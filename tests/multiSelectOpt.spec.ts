import {test,expect,Locator} from '@playwright/test'

test('multi select dropdown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //1. select option from the drop down (there are 4 ways to select an option)
    //await page.locator('#colors').selectOption(['Red','Blue','Green']) //using visible text
    //await page.locator('#colors').selectOption(['red','green','white']) //using value attribute
    //await page.locator('#colors').selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}]) //using label
    await page.locator('#colors').selectOption([{index:0},{index:1},{index:2}]) //using label

    //2. Check no.of options in the dropdown(count the options)
    const dropdownOpts:Locator=page.locator('#colors>option')
    await expect(dropdownOpts).toHaveCount(7)

    //3. check an option present in the dropdown
    const optionsText:String[]=(await dropdownOpts.allTextContents()).map(text=>text.trim())
    console.log(optionsText)
    expect(optionsText).toContain('Green') //check if the array contains "Green"

    //4. printing options from the dropdown using for loop
    for(const option of optionsText)
    {
        console.log(option)
    }
    await page.waitForTimeout(3000)
})