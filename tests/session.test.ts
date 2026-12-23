import {it,expect,vi,afterEach} from "vitest"
import {readSession,writeSession,sessionSnapshot,subscribeSession} from "../src/app/account/model"
afterEach(()=>vi.unstubAllGlobals())
it("publishes same-tab changes and retains a stable raw snapshot",()=>{
const store=new Map<string,string>()
vi.stubGlobal("window",new EventTarget())
vi.stubGlobal("sessionStorage",{getItem:(k:string)=>store.get(k)??null,setItem:(k:string,v:string)=>store.set(k,v),removeItem:(k:string)=>store.delete(k)})
const changed=vi.fn(),stop=subscribeSession(changed)
expect(readSession()).toBeNull()
const account={phone:"09000000000",name:"",size:"M" as const,addresses:[]}
writeSession(account)
expect(readSession()).toEqual(account)
expect(sessionSnapshot()).toBe(sessionSnapshot())
writeSession(null)
expect(sessionSnapshot()).toBeNull()
stop();writeSession(account);expect(changed).toHaveBeenCalledTimes(2)
})
it("treats corrupted or blocked storage as guest",()=>{
expect(readSession("{")).toBeNull()
expect(readSession('{}')).toBeNull()
vi.stubGlobal("sessionStorage",{getItem:()=>{throw Error("blocked")}})
expect(readSession()).toBeNull()
})
