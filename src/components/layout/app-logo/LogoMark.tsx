// Shared logo + app name "mark" rendered in the header (desktop & mobile, next to the
// hamburger) and in the mobile drawer. Logo priority: live App Builder preview data URL
// → public logo candidate → branded OptaFX vector mark. The app name comes from the
// live preview, else the resolved deploy/build name.
import { useEffect, useMemo, useState } from 'react';
import {
    getPreviewAppName,
    getPreviewLogo,
    getPreviewShowAppName,
    subscribePreviewAppName,
    subscribePreviewLogo,
    subscribePreviewShowAppName,
} from '@/utils/live-branding-store';
import { isPreviewMode } from '@/utils/is-preview-mode';
import { getAppName, getLogoCandidates, getShowAppName } from '../../../utils/branding';

type TLogoMarkProps = {
    height?: number;
};

const OptaFXLogo = ({ height }: { height: number }) => (
    <svg
        className='app-header__logo-img app-header__logo-vector'
        width={height}
        height={height}
        viewBox='0 0 100 100'
        role='img'
        aria-label='OptaFX logo'
    >
        <circle cx='50' cy='50' r='47' fill='#fff' stroke='#0b1f3a' strokeWidth='5' />
        <circle cx='50' cy='50' r='38' fill='none' stroke='#e31b4b' strokeWidth='2.5' opacity='.9' />
        <path d='M50 22a28 28 0 1 0 0 56a28 28 0 0 0 0-56Zm0 10a18 18 0 1 1 0 36a18 18 0 0 1 0-36Z' fill='#0b1f3a' fillRule='evenodd' />
        <path d='M27 62L42 48L52 55L73 32' fill='none' stroke='#e31b4b' strokeWidth='5' strokeLinecap='round' strokeLinejoin='round' />
        <path d='M62 32H73V43' fill='none' stroke='#e31b4b' strokeWidth='5' strokeLinecap='round' strokeLinejoin='round' />
        <path d='M28 72V63M36 72V57M64 72V59M72 72V51' stroke='#0b1f3a' strokeWidth='4' strokeLinecap='round' />
    </svg>
);

export const LogoMark = ({ height = 32 }: TLogoMarkProps) => {
    const [previewLogo, setPreviewLogo] = useState<string | null>(getPreviewLogo());
    const [previewAppName, setPreviewAppName] = useState<string | null>(getPreviewAppName());
    const [previewShowName, setPreviewShowName] = useState<boolean>(getPreviewShowAppName());
    const [candidateIndex, setCandidateIndex] = useState(0);

    useEffect(() => subscribePreviewLogo(setPreviewLogo), []);
    useEffect(() => subscribePreviewAppName(setPreviewAppName), []);
    useEffect(() => subscribePreviewShowAppName(setPreviewShowName), []);

    const candidates = useMemo(() => {
        const fileFallbacks = isPreviewMode() ? [] : getLogoCandidates();
        return previewLogo ? [previewLogo, ...fileFallbacks] : [...fileFallbacks];
    }, [previewLogo]);

    useEffect(() => setCandidateIndex(0), [candidates]);

    const appName = previewAppName || getAppName();
    const showName = isPreviewMode() ? previewShowName : getShowAppName();
    const logoSrc = candidateIndex < candidates.length ? candidates[candidateIndex] : null;

    return (
        <span className='app-header__logo-mark'>
            {logoSrc ? (
                <img
                    data-logo
                    src={logoSrc}
                    alt={appName}
                    className='app-header__logo-img'
                    style={{ height: `${height}px` }}
                    onError={() => setCandidateIndex(index => index + 1)}
                />
            ) : (
                <OptaFXLogo height={height} />
            )}
            {showName && (
                <span className='app-header__logo-copy'>
                    <span className='app-header__logo-text'>{appName}</span>
                    <span className='app-header__logo-subtitle'>
                        Powered by <span className='app-header__logo-provider'>Deriv</span>
                    </span>
                </span>
            )}
        </span>
    );
};
