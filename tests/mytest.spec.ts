import {test,expect} from "@playwright/test";

// Syntax of a writing a test:
// test("title of test",()=>{

//     step1
//     step2
//     step3

// })

//fixture - global variable  :  page,browser
test('Verify the page title',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    let tit:string= await page.title()
    console.log(tit)
    await expect(page).toHaveTitle("Practice Page")
}) 