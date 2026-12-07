import { lazy, Suspense, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Loader, useDevice } from '@deriv-com/ui';
import { localize } from '@deriv-com/translations';
import { useStore } from '@/hooks/useStore';
import ChartModalDesktop from './chart-modal-desktop';

const ChartWrapper = lazy(() => import('../chart-wrapper'));

const ChartModalMobile = observer(() => {
    const { dashboard } = useStore();
    const {
        is_chart_modal_visible,
        is_chart_modal_showing_last_digit_stats,
        setChartModalVisibility,
    } = dashboard;

    useEffect(() => {
        if (!is_chart_modal_visible) return undefined;
        const previous_overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous_overflow;
        };
    }, [is_chart_modal_visible]);

    if (!is_chart_modal_visible) return null;

    return (
        <div className='bot-builder-mobile-chart-modal' role='dialog' aria-modal='true' aria-label={localize('Charts')}>
            <div className='bot-builder-mobile-chart-modal__header'>
                <span>
                    {is_chart_modal_showing_last_digit_stats
                        ? localize('Last Digit Analysis')
                        : localize('Charts')}
                </span>
                <button
                    type='button'
                    className='bot-builder-mobile-chart-modal__close'
                    aria-label={localize('Close chart')}
                    onClick={() => setChartModalVisibility()}
                >
                    ×
                </button>
            </div>
            <div className='bot-builder-mobile-chart-modal__content'>
                <Suspense fallback={<Loader />}>
                    <ChartWrapper show_digits_stats={is_chart_modal_showing_last_digit_stats} />
                </Suspense>
            </div>
        </div>
    );
});

export const ChartModal = observer(() => {
    const { isDesktop } = useDevice();
    const { dashboard, chart_store } = useStore();
    const { is_chart_modal_visible } = dashboard;
    const { updateSymbol } = chart_store;

    useEffect(() => {
        if (is_chart_modal_visible) updateSymbol();
    }, [is_chart_modal_visible, updateSymbol]);

    return (
        <Suspense fallback={<Loader />}>
            {isDesktop ? <ChartModalDesktop /> : <ChartModalMobile />}
        </Suspense>
    );
});

export default ChartModal;
