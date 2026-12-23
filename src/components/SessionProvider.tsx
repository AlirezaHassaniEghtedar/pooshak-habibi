"use client"
import {createContext,useContext,useEffect,useMemo,useState,useSyncExternalStore,type ReactNode} from 'react'
import {usePathname,useRouter} from 'next/navigation'
import {sessionSnapshot,readSession,subscribeSession,writeSession,type Account} from '@/app/account/model'
import {useStore} from './Store'
type Session={account:Account|null;ready:boolean;leaving:boolean;save:(next:Account)=>boolean;logout:()=>void}
const Context=createContext<Session|null>(null)
export function useSession(){
const value=useContext(Context)
if(!value)throw Error("Missing SessionProvider")
return value
}
export function SessionProvider({children}:{children:ReactNode}){
 const raw=useSyncExternalStore<string|null|undefined>(subscribeSession,sessionSnapshot,()=>undefined)
 const account=useMemo(()=>readSession(raw??null),[raw])
 const {notify}=useStore(),router=useRouter(),path=usePathname()
 const [leaving,setLeaving]=useState(false)
 useEffect(()=>setLeaving(false),[path])
 function save(next:Account|null){
 try{writeSession(next);return true}catch{notify("ذخیره در این زبانه ممکن نیست.");return false}
 }
 function logout(){
 if(!account||!save(null))return
 if(path.startsWith('/account')){setLeaving(true);router.replace('/')}
 notify("از حساب خارج شدید")
 }
 return <Context.Provider value={{account,ready:raw!==undefined,leaving,save,logout}}>{children}</Context.Provider>
}
