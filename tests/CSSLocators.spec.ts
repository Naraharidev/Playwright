/*

CSS-cascading style sheets
2 types of css locators:
1. absolute CSS locator
2. relative CSS locator

tag with id -> tag_name#Id_value
tag with class -> tag_name.Class_value
tag with any other attribute -> tag_name[attribute_name=attribute_value]
tag with class and attribute -> tag_name.Class_value[attribure_name=attribute_value]

page.locator(css/xpath)
*/

import {test,expect,Locator} from '@playwright/test'

test('CSS Locators',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    //tag#id
    // const searchBox:Locator=page.locator('input#small-searchterms')
    // await searchBox.fill('T-shirts')
    // await expect(page.locator('input#small-searchterms')).toBeVisible()
    // await page.locator('input#small-searchterms').fill('T-shirts')

    //tag.class
    // await expect(page.locator('input.ui-autocomplete-input')).toBeVisible()
    // await page.locator('input.ui-autocomplete-input').fill('T-shirts')


    //tag[attribute=value]
    // await expect(page.locator('input[name=q]')).toBeVisible()
    // await page.locator("input[name='q']").fill('T-shirts')

    //tag.class_name[attribute=value]
     await expect(page.locator("input.ui-autocomplete-input[value='Search store']")).toBeVisible()
    await page.locator("input.ui-autocomplete-input[value='Search store']").fill('T-shirts')

    //absolute css - html>body>div:nth-child(2)
    //AND condition-> input[type='text'][name='username']
    //OR condition-> input[type='text'], input[type='password']
    //NOT codition-> input:not([type='password']):not([type='email'])
    //sibling -> div + input

// | [name^='user']     | Starts with         
// | [name$='name']     | Ends with         
// | [name*='user']     | Contains         
// | [name='username']  | Exact match       
// | [name~='user']     | Contains exact word 
// | [name|='user']     | Exact value or starts with user

    await page.waitForTimeout(3000);
})