import { useEffect, useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import useThemeSwitcher from '@/hooks/useThemeSwitcher';
import { LegacyThemeDarkIcon, LegacyThemeLightIcon } from '@deriv/quill-icons/Legacy';
import { useTranslations } from '@deriv-com/translations';

type ChangeThemeProps = {
    className?: string;
};

const ChangeTheme = observer(({ className }: ChangeThemeProps) => {
    const { is_dark_mode_on, toggleTheme } = useThemeSwitcher();
    const { localize } = useTranslations();
    const [showLabel, setShowLabel] = useState(false);
    const labelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (labelTimer.current) clearTimeout(labelTimer.current);
        };
    }, []);

    const handleClick = () => {
        toggleTheme();
        setShowLabel(true);
        if (labelTimer.current) clearTimeout(labelTimer.current);
        labelTimer.current = setTimeout(() => setShowLabel(false), 1800);
    };

    return (
        <span className={`app-header__theme-control ${className ?? ''}`}>
            <button
                type='button'
                className='app-header__theme-toggle'
                aria-label={localize('Change theme')}
                aria-expanded={showLabel}
                onClick={handleClick}
            >
                {!is_dark_mode_on ? <LegacyThemeLightIcon iconSize='sm' /> : <LegacyThemeDarkIcon iconSize='sm' />}
                {showLabel && <span className='app-header__theme-label'>{localize('Change theme')}</span>}
            </button>
        </span>
    );
});

export default ChangeTheme;
