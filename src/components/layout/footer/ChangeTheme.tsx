import { useState } from 'react';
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

    const handleClick = () => {
        toggleTheme();
        setShowLabel(true);
    };

    return (
        <span className={`app-header__theme-control ${className ?? ''}`}>
            <button
                type='button'
                className='app-header__theme-toggle'
                aria-label={localize('Change theme')}
                aria-expanded={showLabel}
                onClick={handleClick}
                onBlur={() => setShowLabel(false)}
            >
                {!is_dark_mode_on ? <LegacyThemeLightIcon iconSize='sm' /> : <LegacyThemeDarkIcon iconSize='sm' />}
                {showLabel && <span className='app-header__theme-label'>{localize('Change theme')}</span>}
            </button>
        </span>
    );
});

export default ChangeTheme;
