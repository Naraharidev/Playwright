import {test,expect,Locator} from '@playwright/test'
//innerText() vs textContent()
test("Comparing methods",async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const products:Locator=page.locator('.product-title')
    const count:number= await products.count()
    //1. innerText() vs textContent()
    // console.log(await products.nth(1).innerText()) // print visible text
    // console.log(await products.nth(1).textContent()) // print with hidden content like lineBreaks, spaces, tabs and new lines
    for(let i=0;i<count;i++){
        console.log(await products.nth(i).innerText())
    }

    for(let i=0;i<count;i++){
        console.log(await products.nth(i).textContent())
    }
})

// allInnerText() vs allTextContent()

test.only("comparing methods",async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const products:Locator=page.locator('.product-title')
    
    //const count:number= await products.count()
    
    const productNames:string[]=await products.allInnerTexts()
    console.log("product names captured by allInnerTexts(): ", productNames)
    const productNames1:string[]=await products.allTextContents()
    console.log("product names using allTextContent before trim:",productNames1)
    const productTimmer=productNames1.map(text=>text.trim())
    console.log("product names using allTextContent after trim:",productTimmer)

    //all()
    const loc:Locator[]=await products.all() // return the each locator in the array
    console.log(await loc[1].innerText())

    for(let prodLoc of loc)
    {
        console.log(await prodLoc.innerText())
    }
    
})