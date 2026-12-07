import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import DraggableResizeWrapper from '@/components/draggable/draggable-resize-wrapper';
import TradingViewComponent from '@/components/trading-view-chart/trading-view';
import { useStore } from '@/hooks/useStore';
import { localize } from '@deriv-com/translations';
import { useDevice } from '@deriv-com/ui';

const TradingViewModal = observer(() => {
    const { dashboard, chart_store } = useStore();
    const { is_trading_view_modal_visible, setTradingViewModalVisibility } = dashboard;
    const { updateSymbol } = chart_store;
    const { isDesktop } = useDevice();

    useEffect(() => {
        if (!is_trading_view_modal_visible) return undefined;
        updateSymbol();
        if (isDesktop) return undefined;
        const previous_overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous_overflow;
        };
    }, [is_trading_view_modal_visible, isDesktop, updateSymbol]);

    if (!is_trading_view_modal_visible) return null;

    if (!isDesktop) {
        return (
            <div
                className='bot-builder-mobile-chart-modal bot-builder-mobile-chart-modal--tradingview'
                role='dialog'
                aria-modal='true'
                aria-label={localize('TradingView Chart')}
            >
                <div className='bot-builder-mobile-chart-modal__header'>
                    <span>{localize('TradingView Chart')}</span>
                    <button
                        type='button'
                        className='bot-builder-mobile-chart-modal__close'
                        aria-label={localize('Close TradingView chart')}
                        onClick={setTradingViewModalVisibility}
                    >
                        ×
                    </button>
                </div>
                <div className='bot-builder-mobile-chart-modal__content'>
                    <TradingViewComponent />
                </div>
            </div>
        );
    }

    return (
        <DraggableResizeWrapper
            boundary='.main'
            header={localize('TradingView Chart')}
            onClose={setTradingViewModalVisibility}
            modalWidth={526}
            modalHeight={595}
            minWidth={526}
            minHeight={524}
            enableResizing
        >
            <div style={{ height: 'calc(100% - 6rem)', padding: '0.5rem' }}>
                <TradingViewComponent />
            </div>
        </DraggableResizeWrapper>
    );
});

export default TradingViewModal;
