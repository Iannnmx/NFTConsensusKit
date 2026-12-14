// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NFTConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NFTConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
