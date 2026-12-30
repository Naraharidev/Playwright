import {test,expect,Locator} from '@playwright/test'

test("auto suggest dropdown",async({page})=>{
    await page.goto('https://www.flipkart.com/')

    // const closeButton = page.getByRole('button', { name: '✕' });

    // if (await closeButton.isVisible()) {
    //     await closeButton.click();
    // }

    await page.getByRole('textbox', {name: 'Search for Products, Brands and More'}).fill('smart');
    await page.waitForTimeout(3000)
    const options:Locator=page.locator('ul>li')  // fetch auto suggistion dropdow
    const count=await options.count()            //count options
    console.log("No. of suggested options: ",count)

    console.log('5th option: ', await options.nth(5).innerText())

    for(let i=0;i<count;i++)
    {
        console.log(await options.nth(i).textContent());
    }

    for(let i=0;i<count;i++)
    {
        const text:string=await options.nth(i).innerText()
        console.log(text)
        if(text==="smart tv")
        {
          //  options.nth(i).click()
            break
        }

    }
    
    await page.waitForTimeout(5000)
})