import {
    DateRangeType,
    MyChannelType,
    MyProgramType,
    PlanbyProps,
    PlanbyZoomLevel,
    usePlanbyProps
} from "../types/schedule.types.ts";
import {useEffect, useMemo, useState} from "react";
import {Theme, useEpg} from "@nessprim/planby-pro";
import dayjs from "dayjs";
import duration, {Duration} from 'dayjs/plugin/duration'
import {useDebounceFn} from "@ant-design/pro-components";

dayjs.extend(duration)

const theme: Theme = {
    primary: {
        600: '#ffffff', // program background
        900: '#ffffff', // entire background
    },
    grey: {
        300: '#080D10' // program title
    },
    white: '#d1d1d1', // scrollbar when hover
    green: {
        300: '#3A89D8', // current time indicator
        200: "#3A89D8" // current time label
    },
    loader: {
        teal: '#5DDADB',
        purple: '#3437A2',
        pink: '#F78EB6',
        bg: '#171923db',
    },
    scrollbar: {
        border: '#ffffff',
        thumb: {
            bg: '#e1e1e1',
        },
    },
    gradient: {
        blue: {
            300: '#002eb3',
            600: '#002360',
            900: '#051937',
        },
    },
    text: {
        grey: {
            300: '#a0aec0',
            500: '#718096', // program text
        },
    },
    timeline: {
        divider: {
            bg: '#718096',
        },
    },
    teal: {
        100: "#6e8cff" // timeline date
    },
    grid: {
        item: "red",
        divider: "red",
        highlight: "red"
    }
}

export function usePlanbyStyle(): string {
    return useMemo(() => {
        //language=CSS
        return `
            .planby {
                /* Layout */

                .planby-layout {
                    scrollbar-width: thin;
                }

                .planby-corner-box {
                    background: transparent;
                }

                /* Line */

                .planby-line {
                }

                /* Current time */

                .planby-current-time {
                }

                .planby-current-content {
                }

                /* Channels */

                .planby-channels {
                }

                /* Channel */

                .planby-channel {
                }

                /* Program */

                .planby-program {

                }

                .planby-program-content {
                }

                .planby-program-flex {
                }

                .planby-program-stack {
                }

                .planby-program-title {
                }

                .planby-program-text {
                }

                /* Timeline */

                .planby-timeline-wrapper {
                }

                .planby-timeline-box {
                }

                .planby-timeline-time {
                }

                .planby-timeline-dividers {
                }

                .planby-timeline-wrapper {
                }
            }
        `
    }, []);
}
export function GetDurationBetween(start: string, end: string): Duration {
    const startDate = dayjs(start);
    const endDate = dayjs(end);
    if (!startDate.isValid() || !endDate.isValid()) {
        return dayjs.duration(0);
    }
    const different = Math.abs(endDate.diff(startDate))
    return dayjs.duration(different);
}

export function FormatDurationAsTimeSpan(duration: Duration, format: "__:__" | "HH[h] mm[m]"): string {
    const hours = Math.floor(duration.asHours());
    const mins = Math.floor(duration.asMinutes() % 60);
    if (format === 'HH[h] mm[m]') {
        return `${hours}h ${mins.toString().padStart(2, '0')}m`;
    } else {
        return `${hours}:${mins.toString().padStart(2, '0')}`;
    }
}

export function usePlanby(props: usePlanbyProps): PlanbyProps {
    const [channels, setChannels] = useState<MyChannelType[]>([]);
    const [programs, setPrograms] = useState<MyProgramType[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [startDate, setStartDate] = useState<string>(props.dateRange[0].format("YYYY-MM-DDTHH:mm:ss") );
    const [endDate, setEndDate] = useState<string>(props.dateRange[1].format("YYYY-MM-DDTHH:mm:ss") );
    const dayInterval = GetDurationBetween(startDate, endDate).days();

    const dayWidthRatio: Record<PlanbyZoomLevel, number> = {
        "0": 380,
        "1": 700,
        "2": 1400,
        "3": 2250,
    }

    const channelsData = useMemo(() => channels, [channels]);
    const programsData = useMemo(() => programs, [programs]);

    const fetchData = useDebounceFn(async () => {
        console.log(`Fetching data from ${startDate} to ${endDate}`);
        setIsLoading(true);
        await props.request(startDate, endDate, setChannels, setPrograms);
        setIsLoading(false);
    }, 200);

    async function fetchNewRangeData(dateRange: DateRangeType) {
        setEndDate(dateRange[1].format("YYYY-MM-DDTHH:mm:ss"));
        setStartDate(dateRange[0].format("YYYY-MM-DDTHH:mm:ss"));
        await fetchData.run();
    }

    useEffect(() => {
        fetchData.run();
    }, []);

    const planby = useEpg({
        ...props,
        startDate: startDate,
        endDate: endDate,
        channels: channelsData,
        epg: programsData,
        dayWidth: dayInterval * dayWidthRatio[props.zoomLevel],
        theme: theme,
        timelineDividers: 1,
        globalStyles: usePlanbyStyle(),
        // isInitialScrollToNow: true,
        isCurrentTime: true,
    });

    return {
        isLoading: isLoading,
        reload: async (newDateRange) => {
            if (newDateRange) {
                await fetchNewRangeData(newDateRange);
            } else {
                await fetchData.run();
            }
        },
        ...planby
    };
}