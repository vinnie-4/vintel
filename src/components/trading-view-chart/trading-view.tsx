import { observer } from 'mobx-react-lite';
import { useStore } from '@/hooks/useStore';

const TradingViewComponent = observer(() => {
    const { chart_store } = useStore();
    const { symbol } = chart_store;
    const chart_url = new URL('https://charts.deriv.com/deriv');
    chart_url.searchParams.set('hide-signup', 'true');
    if (symbol) chart_url.searchParams.set('symbol', symbol);

    return (
        <iframe
            id='trading-view-iframe'
            title='Deriv TradingView chart'
            style={{ width: '100%', height: '100%', backgroundColor: 'white', border: 0 }}
            src={chart_url.toString()}
        />
    );
});

export default TradingViewComponent;
