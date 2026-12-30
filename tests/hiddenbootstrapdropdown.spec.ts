import {test,expect,Locator} from '@playwright/test'

test('Bootstrap hidden dropdown', async({page})=>{

    //Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.locator('input[name="username"]').fill('Admin')
    await page.locator('input[name="password"]').fill('admin123')
    await page.locator('button[type="submit"]').click()

    //click on the PIM
    await page.getByText('PIM').click()
    await page.locator('form i').nth(2).click() // clicked on job title dropdown
    await page.waitForTimeout(1000)
    const options:Locator=page.locator("div[role='listbox'] span")//capture all the options from dropdown
    const count:number=await options.count()
    console.log(count)

    console.log("All the text contenst: ",await options.allTextContents())

    for(let i=0;i<count;i++)
    {
        console.log(await options.nth(i).textContent())
    }

    //select or click on opition
    for(let i=0;i<count;i++)
    {
        const text=await options.nth(i).textContent()
        if(text==='Automaton Tester')
        {
            await options.nth(i).click()
            break
        }
    }
    await page.waitForTimeout(3000)
})