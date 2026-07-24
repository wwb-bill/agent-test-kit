import type{Snapshot,SnapshotStore,CompareResult,TestCase,TestReport,TestResult}from"./types.js";
export class SnapshotTester{private store:SnapshotStore={snapshots:{},version:"1.0"};
 capture(id:string,output:unknown,tags?:string[]):Snapshot{const s:Snapshot={id,output,timestamp:Date.now(),tags};this.store.snapshots[id]=s;return s;}
 compare(id:string,actual:unknown):CompareResult{const s=this.store.snapshots[id];if(!s)return{id,matched:false,expected:undefined,actual,diff:"no snapshot"};const m=JSON.stringify(s.output)===JSON.stringify(actual);return{id,matched:m,expected:s.output,actual,diff:m?undefined:"output differs"};}
 snapshotCount():number{return Object.keys(this.store.snapshots).length;}
 clear(){this.store.snapshots={};}}

export class RegressionTester{
 run(cases:TestCase[],fn:(i:Record<string,unknown>)=>unknown):TestReport{const rs:TestResult[]=[];for(const tc of cases){const a=fn(tc.input);const p=JSON.stringify(a)===JSON.stringify(tc.expected);rs.push({name:tc.name,passed:p,expected:tc.expected,actual:a});}const pc=rs.filter(r=>r.passed).length;return{passed:pc===rs.length,total:rs.length,passedCount:pc,failedCount:rs.length-pc,results:rs};}
 async runAsync(cases:TestCase[],fn:(i:Record<string,unknown>)=>Promise<unknown>):Promise<TestReport>{const rs:TestResult[]=[];for(const tc of cases){const a=await fn(tc.input);const p=JSON.stringify(a)===JSON.stringify(tc.expected);rs.push({name:tc.name,passed:p,expected:tc.expected,actual:a});}const pc=rs.filter(r=>r.passed).length;return{passed:pc===rs.length,total:rs.length,passedCount:pc,failedCount:rs.length-pc,results:rs};}}