import {test,expect,Locator} from '@playwright/test'

test('single select dropdown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //1. select option from the drop down (there are 4 ways to select an option)
    await page.locator('#country').selectOption('India') //visible text
    // await page.locator('#country').selectOption({value:'uk'}) // by using value attribute
    // await page.locator('#country').selectOption({label:'India'}) //by using label
    // await page.locator('#country').selectOption({index:3}) //by using index start from 0,1,2.....

    //2. Check no.of options in the dropdown(count the options)
    const dropdownOpts:Locator=page.locator('#country>option')
    await expect(dropdownOpts).toHaveCount(10)

    //3. check an option present in the dropdown
    const optionsText:String[]=(await dropdownOpts.allTextContents()).map(text=>text.trim())
    console.log(optionsText)
    expect(optionsText).toContain('Japan') //check if the array contains "Japan"

    //4. printing options from the dropdown using for loop
    for(const opt of optionsText)
    {
        console.log(opt)
    }

    await page.waitForTimeout(3000)
})