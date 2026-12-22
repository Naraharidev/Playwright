import{test,expect,Locator} from '@playwright/test'

test('text input actions',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const textBox:Locator=page.locator('#name')
    await expect(textBox).toBeVisible()
    await expect(textBox).toBeEnabled()
    const maxLenght:any= await textBox.getAttribute('maxlength')  // return value of maxlength attribute of the element
    expect(maxLenght).toBe('15')
    await textBox.fill("John Canedy")
   // console.log("text content of firstName: ",await textBox.textContent()) // return empty
   console.log("text content of firstName: ",await textBox.inputValue()) // return the input value of text box
   expect(await textBox.inputValue()).toBe('John Canedy')

   await page.waitForTimeout(3000)
})



test('radio button actions',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    const radio:Locator=page.locator('#male')
    await expect(radio).toBeVisible();
    await expect(radio).toBeEnabled();
    
    expect(await radio.isChecked()).toBe(false)

    await radio.check() //select radio button
    expect(await radio.isChecked()).toBe(true)  
    await expect(radio).toBeChecked()  //alternative for above line. most preferable 
       
    await page.waitForTimeout(3000)
})

test.only('Check Box actions',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //1.select specific checkbox using getByLabel
    const sunday:Locator=page.getByLabel('Sunday')
    // await sunday.check()
    // await expect(sunday).toBeChecked()

    //2. select all checkboxes and assert each is checked
    const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const checkBoxes:Locator[]=days.map(index=>page.getByLabel(index))
    expect(checkBoxes.length).toBe(7)
    for(const chBox of checkBoxes)
    {
        await chBox.check()
        await expect(chBox).toBeChecked()
    }

    await page.waitForTimeout(2000)
    //3.uncheck last 3 checkboxes and assert

     for(const chBox of checkBoxes.slice(-3))
    {
        await chBox.uncheck()
        await expect(chBox).not.toBeChecked()
    }
    
    await page.waitForTimeout(2000)
    //4. check if unchecked.uncheck if checked.
     for(const chBox of checkBoxes)
    {
        if(await chBox.isChecked()){
            await chBox.uncheck()
            await expect(chBox).not.toBeChecked()
        
        }

        else{
            await chBox.check()
            await expect(chBox).toBeChecked()
        }

    }
    await page.waitForTimeout(2000)
     //5. select the check box based on the value.

     const day:string='Wednesday'
     for(const label of days)
     {
        if(label.toLowerCase()===day.toLowerCase())
        {
            const ch:Locator=page.getByLabel(label)
            await ch.check()
            await expect(ch).toBeChecked()
        }
     }
    await page.waitForTimeout(3000)
})