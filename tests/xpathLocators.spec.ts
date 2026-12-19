import {test,expect,Locator} from '@playwright/test'

test("xpath example",async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/desktops')

    //absolute xpath
    const logo:Locator=page.locator('xpath=/html/body/div[4]/div[1]/div[1]/div[1]/a/img[1]')
    await expect(logo).toBeVisible()

    //relative xpath
    const logor:Locator=page.locator('//img')
    await expect(logor.first()).toBeVisible()

    //contains
    const products:Locator=page.locator("xpath=//h2/a[contains(@href,'computer')]")
    const productsCount: number=await products.count()
    console.log("computer related product: ",productsCount)
    expect(productsCount).toBeGreaterThan(0);

    //console.log(await products.textContent())  //Error: strict mode violation

    console.log("First computer related product: ",await products.first().textContent())
    console.log("last computer related product: ",await products.last().textContent())
    console.log("nth computer related product: ",await products.nth(1).textContent())

    let productTitles:string[]=await products.allTextContents() //getting all the matched products in to an array
    for(let pt of productTitles){
        console.log(pt)
    }


})