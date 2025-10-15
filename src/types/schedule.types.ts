import type {Dayjs} from "dayjs";
import type {Dispatch, SetStateAction} from "react";
import type {
    Area,
    ChannelWithOmittedUuid,
    DragAndDrop,
    FetchZone,
    Grid,
    HoursInDay,
    Mobile,
    Mode,
    Overlap,
    ProgramWithOmittedUuid,
    Snap,
    Timezone
} from "@nessprim/planby-pro/dist/Epg/helpers";
import {Channel, Program, useEpg} from "@nessprim/planby-pro";

export type DateRangeType = [start: Dayjs, end: Dayjs]
export type Setter<T> = Dispatch<SetStateAction<T>>;
export type PlanbyZoomLevel = 0 | 1 | 2 | 3;
export type TimezoneOption =
    "Europe/Paris"
    | "Europe/London"
    | "Asia/Dubai"
    | "America/New_York"
    | "Asia/Kuala_Lumpur"
    | "Etc/UTC";

export interface usePlanbyProps {
    request: (startDate: string, endDate: string, setChannels: Setter<MyChannelType[]>, setPrograms: Setter<MyProgramType[]>) => Promise<void>;
    width?: number;
    height?: number;
    dateRange: DateRangeType;
    liveRefreshTime?: number;
    mode?: Mode;
    timezone?: Timezone;
    overlap?: Overlap;
    timelineDividers?: number;
    snap?: Snap;
    grid?: Grid;
    fetchZone?: FetchZone;
    mobile?: Mobile;
    dnd?: DragAndDrop;
    areas?: Area[];
    hoursInDays?: HoursInDay[];
    globalStyles?: string;
    dayWidth?: number;
    sidebarWidth?: number;
    timelineHeight?: number;
    itemHeight?: number;
    itemOverscan?: number;
    channelMapKey?: string;
    programChannelMapKey?: string;
    zoomLevel: PlanbyZoomLevel;
}

export interface PlanbyProps extends ReturnType<typeof useEpg> {
    isLoading: boolean;
    reload: (newDateRange?: DateRangeType) => Promise<void>;
}

export type MyChannelType = ChannelWithOmittedUuid & {
    data: PrinterPrintJobDto
}

export type MyChannelWithData = Channel & {
    data: PrinterDto
}

export type MyProgramType = ProgramWithOmittedUuid & {
    printerId: string,
    data: PrintJobDto
}

export type MyProgramWithData = Program & {
    data: PrintJobDto
}

export interface PrinterPrintJobDto extends PrinterDto {
    printJobs: PrintJobDto[]
}

export interface PrinterDto {
    printerId: string;
    name: string;
}

export interface PrintJobDto {
    id: string;
    printJobId: string;
    jobName: string;
    startTime: string;
    finishTime: string;
    cleanTime: string;
}