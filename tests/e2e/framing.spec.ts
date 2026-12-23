import {test,expect} from '@playwright/test'
test("editorial photography fits the viewport",async({page})=>{
test.setTimeout(150000)
for(const route of ['/','/lookbook','/collections','/about','/product/linen-blazer']){
await page.goto(route)
for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
const height=width<768?720:900
await page.setViewportSize({width,height})
const sizes=await page.locator('.hero-img img,.campaign img,.look-frame img,.lookbook-photo,.main-photo img,.category img,.story img,main .stack>img').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height))
expect(sizes.length).toBeGreaterThan(0)
expect(Math.max(...sizes),route+" "+width).toBeLessThanOrEqual(height*(width<700?.75:.85)+1)
if(route==='/'&&width>=1024)expect((await page.locator('.look').boundingBox())!.height).toBeLessThanOrEqual(height)
}
}
})
