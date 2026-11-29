import { useEffect, useState } from 'react';
import './floating-scanner.scss';

const FloatingScanner = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return (
        <>
            <button
                type='button'
                className='floating-scanner-trigger'
                aria-label='Open AI Scanner'
                title='AI Scanner'
                aria-haspopup='dialog'
                aria-expanded={isOpen}
                onClick={() => setIsOpen(true)}
            >
                <span className='floating-scanner-trigger__spark' aria-hidden='true'>✦</span>
            </button>

            {isOpen && (
                <div
                    className='floating-scanner-backdrop'
                    onMouseDown={event => {
                        if (event.target === event.currentTarget) setIsOpen(false);
                    }}
                >
                    <section
                        className='floating-scanner-dialog'
                        role='dialog'
                        aria-modal='true'
                        aria-labelledby='floating-scanner-title'
                    >
                        <header className='floating-scanner-dialog__header'>
                            <div className='floating-scanner-dialog__identity'>
                                <span className='floating-scanner-dialog__icon' aria-hidden='true'>✦</span>
                                <div>
                                    <h2 id='floating-scanner-title'>AI Scanner</h2>
                                    <p>Vintel workspace assistant</p>
                                </div>
                            </div>
                            <button
                                type='button'
                                className='floating-scanner-dialog__close'
                                aria-label='Close AI Scanner'
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </header>
                        <div className='floating-scanner-dialog__body'>
                            <div className='floating-scanner-dialog__orb' aria-hidden='true'>
                                <span>✦</span>
                            </div>
                            <h3>Your scanner space</h3>
                            <p>
                                This is a demo interface. It does not generate trading signals,
                                recommend contracts, load trading strategies, or execute trades.
                            </p>
                            <div className='floating-scanner-dialog__status'>
                                <span aria-hidden='true' />
                                Demo interface
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
};

export default FloatingScanner;
