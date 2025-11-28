import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import Home from '@/app/page'

// Mock child components to avoid complex rendering in unit tests
jest.mock('@/components/hero-section', () => ({
    HeroSection: () => <div data-testid="hero-section">Hero Section</div>,
}));

jest.mock('@/components/upload-card', () => ({
    UploadCard: () => <div data-testid="upload-card">Upload Card</div>,
}));

jest.mock('@/components/editor-panel', () => ({
    EditorPanel: () => <div data-testid="editor-panel">Editor Panel</div>,
}));

jest.mock('@/components/preview-panel', () => ({
    PreviewPanel: () => <div data-testid="preview-panel">Preview Panel</div>,
}));

describe('Home Page', () => {
    it('renders hero section and upload card initially', () => {
        render(<Home />)

        expect(screen.getByTestId('hero-section')).toBeInTheDocument()
        expect(screen.getByTestId('upload-card')).toBeInTheDocument()

        // Editor and Preview should not be visible initially
        expect(screen.queryByTestId('editor-panel')).not.toBeInTheDocument()
        expect(screen.queryByTestId('preview-panel')).not.toBeInTheDocument()
    });
});
