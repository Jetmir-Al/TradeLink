import type { CSSProperties } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/Tooltip/Tooltip';
import { MONTHLY_TREND } from '../../../data/analytics';
import { formatCompactCurrency, formatCurrency, formatInteger } from '../../../utils/format';
import styles from './styles/SpendTrendChart.module.css';

const VIEW_W = 640;
const VIEW_H = 280;
const PAD_L = 46;
const PAD_R = 12;
const PAD_T = 16;
const PAD_B = 30;
const PLOT_W = VIEW_W - PAD_L - PAD_R;
const PLOT_H = VIEW_H - PAD_T - PAD_B;
const MAX_VALUE = 160000;
const GROUP_W = PLOT_W / MONTHLY_TREND.length;
const BAR_W = 26;
const BAR_GAP = 6;
const PAIR_OFFSET = (GROUP_W - (BAR_W * 2 + BAR_GAP)) / 2;
const TICKS = [0, 40000, 80000, 120000, 160000];

const yFor = (value: number): number => PAD_T + PLOT_H * (1 - value / MAX_VALUE);

const SpendTrendChart = () => (
    <article className={styles.card} aria-labelledby="spend-trend-title">
        <header className={styles.cardHead}>
            <h2 id="spend-trend-title" className={styles.title}>
                Order Volume &amp; Spend Trend
            </h2>
            <p className={styles.caption}>Jun – Nov 2026 · monthly wholesale spend</p>
        </header>

        <div className={styles.legend} aria-hidden="true">
            <span className={styles.legendItem}>
                <span className={[styles.swatch, styles.swatchCompleted].join(' ')} />
                Completed
            </span>
            <span className={styles.legendItem}>
                <span className={[styles.swatch, styles.swatchPending].join(' ')} />
                Pending / Draft
            </span>
            <span className={styles.legendItem}>
                <span className={[styles.swatch, styles.swatchTotal].join(' ')} />
                Total trend
            </span>
        </div>

        <div className={styles.chartScroll}>
            <svg
                className={styles.chart}
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                role="group"
                aria-label="Monthly order volume and spend, June to November 2026"
            >
                {TICKS.map((tick) => (
                    <g key={tick}>
                        <line
                            className={styles.gridLine}
                            x1={PAD_L}
                            x2={VIEW_W - PAD_R}
                            y1={yFor(tick)}
                            y2={yFor(tick)}
                        />
                        <text className={styles.axisLabel} x={PAD_L - 8} y={yFor(tick) + 4} textAnchor="end">
                            {formatCompactCurrency(tick)}
                        </text>
                    </g>
                ))}

                {MONTHLY_TREND.map((point, index) => {
                    const groupX = PAD_L + index * GROUP_W;
                    const completedX = groupX + PAIR_OFFSET;
                    const pendingX = completedX + BAR_W + BAR_GAP;
                    const total = point.completedSpend + point.pendingSpend;
                    return (
                        <Tooltip key={point.month}>
                            <TooltipTrigger asChild>
                                <g
                                    className={styles.barGroup}
                                    tabIndex={0}
                                    role="img"
                                    aria-label={`${point.month} 2026: completed ${formatCurrency(point.completedSpend)} across ${point.completedOrders} orders, pending or draft ${formatCurrency(point.pendingSpend)} across ${point.pendingOrders} orders, total ${formatCurrency(total)}`}
                                >
                                    <rect
                                        className={styles.hoverBand}
                                        x={groupX}
                                        y={PAD_T}
                                        width={GROUP_W}
                                        height={PLOT_H}
                                    />
                                    <rect
                                        className={[styles.bar, styles.barCompleted].join(' ')}
                                        style={{ '--bar-index': index * 2 } as CSSProperties}
                                        x={completedX}
                                        y={yFor(point.completedSpend)}
                                        width={BAR_W}
                                        height={PLOT_H * (point.completedSpend / MAX_VALUE)}
                                        rx={3}
                                    />
                                    <rect
                                        className={[styles.bar, styles.barPending].join(' ')}
                                        style={{ '--bar-index': index * 2 + 1 } as CSSProperties}
                                        x={pendingX}
                                        y={yFor(point.pendingSpend)}
                                        width={BAR_W}
                                        height={PLOT_H * (point.pendingSpend / MAX_VALUE)}
                                        rx={3}
                                    />
                                </g>
                            </TooltipTrigger>
                            <TooltipContent side="top" className={styles.tip}>
                                <p className={styles.tipTitle}>{point.month} 2026</p>
                                <p className={styles.tipRow}>
                                    <span className={[styles.tipDot, styles.swatchCompleted].join(' ')} aria-hidden="true" />
                                    Completed · {formatInteger(point.completedOrders)} orders
                                    <span className={[styles.tipValue, 'price-tag'].join(' ')}>
                                        {formatCurrency(point.completedSpend)}
                                    </span>
                                </p>
                                <p className={styles.tipRow}>
                                    <span className={[styles.tipDot, styles.swatchPending].join(' ')} aria-hidden="true" />
                                    Pending / Draft · {formatInteger(point.pendingOrders)} orders
                                    <span className={[styles.tipValue, 'price-tag'].join(' ')}>
                                        {formatCurrency(point.pendingSpend)}
                                    </span>
                                </p>
                                <p className={[styles.tipRow, styles.tipTotal].join(' ')}>
                                    Total spend
                                    <span className={[styles.tipValue, 'price-tag'].join(' ')}>
                                        {formatCurrency(total)}
                                    </span>
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}

                <g className={styles.trendLayer} aria-hidden="true">
                    <polyline
                        className={styles.trendLine}
                        points={MONTHLY_TREND.map(
                            (point, index) =>
                                `${PAD_L + index * GROUP_W + GROUP_W / 2},${yFor(point.completedSpend + point.pendingSpend)}`
                        ).join(' ')}
                    />
                    {MONTHLY_TREND.map((point, index) => (
                        <circle
                            key={point.month}
                            className={styles.trendDot}
                            cx={PAD_L + index * GROUP_W + GROUP_W / 2}
                            cy={yFor(point.completedSpend + point.pendingSpend)}
                            r={3.5}
                        />
                    ))}
                </g>

                {MONTHLY_TREND.map((point, index) => (
                    <text
                        key={point.month}
                        className={styles.axisLabel}
                        x={PAD_L + index * GROUP_W + GROUP_W / 2}
                        y={VIEW_H - 8}
                        textAnchor="middle"
                    >
                        {point.month}
                    </text>
                ))}
            </svg>
        </div>
    </article>
);

export default SpendTrendChart;