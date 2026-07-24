export interface Snapshot{id:string;output:unknown;timestamp:number;tags?:string[];}
export interface SnapshotStore{snapshots:Record<string,Snapshot>;version:string;}
export interface CompareResult{id:string;matched:boolean;expected:unknown;actual:unknown;diff?:string;}
export interface TestCase{name:string;input:Record<string,unknown>;expected:unknown;}
export interface TestReport{passed:boolean;total:number;passedCount:number;failedCount:number;results:TestResult[];}
export interface TestResult{name:string;passed:boolean;expected:unknown;actual:unknown;}