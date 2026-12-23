import {test,expect} from "@playwright/test"
import {checkout,login} from "./helpers"
test("guest receipt never enters account UI or creates a session",async({page})=>{
const paths:string[]=[]
page.on("framenavigated",frame=>{if(frame===page.mainFrame())paths.push(new URL(frame.url()).pathname)})
const id=await checkout(page)
await page.locator('main a.btn').click()
await expect(page).toHaveURL(new RegExp('/track[?]id='+id+'$'))
await expect(page.locator('main')).toContainText(id)
await expect(page.locator('main')).toContainText('کت لینن زنانه')
await expect(page.locator('main')).toContainText('۲٬۵۵۵٬۰۰۰')
await expect(page.locator('.account-grid,main a[href^="/account"],.account-user')).toHaveCount(0)
expect(paths.filter(p=>p.startsWith('/account'))).toEqual([])
expect(await page.evaluate(()=>sessionStorage.getItem("habibi.account.v1"))).toBeNull()
await page.goto('/track')
await page.locator('#id').fill(id.slice(3))
await page.locator('main form .btn').click()
await expect(page.locator('main')).toContainText(id)
})
test('login keeps tracking in account',async({page})=>{const id=await checkout(page);await login(page,"/account/tracking?id="+id);await expect(page.locator('.account-grid')).toContainText(id)})
test('guest legacy route preserves ID and stays public',async({page})=>{await page.goto('/account/tracking?id=HB-1234567890123');await expect(page).toHaveURL(/\/track\?id=HB-1234567890123$/);await expect(page.locator('main')).toContainText("پیدا نشد");expect(await page.evaluate(()=>sessionStorage.getItem("habibi.account.v1"))).toBeNull()})
