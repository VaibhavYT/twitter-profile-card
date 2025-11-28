import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const settingsJson = formData.get('settings') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const settings = JSON.parse(settingsJson || '{}');
    const { intensity = 50, grain = 0, vignette = 0, tone = 'neutral' } = settings;

    const buffer = Buffer.from(await file.arrayBuffer());
    let image = sharp(buffer);

    const metadata = await image.metadata();
    const width = metadata.width || 1000;
    const height = metadata.height || 1000;

    // 1. Resize if too large (optimization)
    if (width > 2000 || height > 2000) {
      image = image.resize(2000, 2000, { fit: 'inside' });
    }

    // 2. Base Retro Adjustments
    // Lower saturation slightly, boost contrast slightly for that "film" look
    // Intensity scales the effect.
    const saturation = 1 - (0.2 * (intensity / 100)); // 1.0 to 0.8
    const brightness = 1 + (0.05 * (intensity / 100)); // 1.0 to 1.05

    image = image.modulate({
      saturation: saturation,
      brightness: brightness,
    });

    // 3. Tone (Tint) - Simplified approach
    if (tone !== 'neutral' && intensity > 10) {
      const tintColor = tone === 'warm' ? { r: 255, g: 245, b: 220 } : { r: 220, g: 235, b: 255 };
      const tintStrength = (intensity / 100) * 0.15; // Max 15% blend
      
      // Use tint() which is simpler and more performant
      image = image.tint(tintColor);
      // Reduce the effect by blending back with modulate
      image = image.modulate({ saturation: 1 - tintStrength });
    }

    // 4. Grain - Simplified and properly sized
    if (grain > 5) {
      // Get current image dimensions after any resizing
      const currentMeta = await image.metadata();
      const imgWidth = currentMeta.width || width;
      const imgHeight = currentMeta.height || height;
      
      // Create noise that exactly matches image dimensions
      const noiseSize = imgWidth * imgHeight * 4;
      const noiseBuffer = Buffer.alloc(noiseSize);
      const grainOpacity = Math.floor((grain / 100) * 100); // 0-100
      
      for (let i = 0; i < imgWidth * imgHeight; i++) {
        const val = Math.floor(Math.random() * 255);
        noiseBuffer[i * 4] = val;     // R
        noiseBuffer[i * 4 + 1] = val; // G
        noiseBuffer[i * 4 + 2] = val; // B
        noiseBuffer[i * 4 + 3] = grainOpacity; // Alpha
      }

      image = image.composite([{
        input: noiseBuffer,
        raw: { width: imgWidth, height: imgHeight, channels: 4 },
        blend: 'over' // Use 'over' instead of 'overlay' for better performance
      }]);
    }

    // 5. Vignette
    if (vignette > 0) {
      // Create a radial gradient SVG
      // Black corners, transparent center
      const radius = Math.max(width, height) / 2;
      const vignetteStrength = (vignette / 100) * 0.8; // Max 80% opacity at corners
      
      const svg = `
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="50%" stop-color="black" stop-opacity="0" />
              <stop offset="100%" stop-color="black" stop-opacity="${vignetteStrength}" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </svg>
      `;

      image = image.composite([{
        input: Buffer.from(svg),
        blend: 'multiply'
      }]);
    }

    const processedBuffer = await image.jpeg({ quality: 90 }).toBuffer();

    return new NextResponse(processedBuffer as unknown as BodyInit, {
      headers: {
        'Content-Type': 'image/jpeg',
        'Content-Disposition': 'attachment; filename="retro-edit.jpg"',
      },
    });

  } catch (error) {
    console.error('Processing error:', error);
    return NextResponse.json({ error: 'Failed to process image' }, { status: 500 });
  }
}
