import {test,expect,Locator} from '@playwright/test'

test("static table",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table:Locator=page.locator("table[name='BookTable']>tbody")
    await expect(table).toBeVisible()

    //count number of rows in a table
    const row:Locator=table.locator("tr") //returns all the rows including header // chaining of locator
    await expect(row).toHaveCount(7)

    const rowCount:number=await row.count();
    console.log("Number of rows in a table: ", rowCount)
    expect(rowCount).toBe(7)

    //count number of header and column
    //const col:Locator=page.locator("table[name='BookTable']>tbody>tr>th")
    const col:Locator=row.locator("th")
    await expect(col).toHaveCount(4)

    const colNum:number=await col.count()
    console.log("No.of columns/headers: ",colNum)
    expect(colNum).toBe(4)

    //read data from 2nd row
    const cells:Locator=row.nth(2).locator("td")
    const secondRowText:string[]=await cells.allInnerTexts()
    console.log("second row data: ",secondRowText)
    await expect(cells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ])

    //read all table data from the table excluding header
    const allRowData:Locator[]=await row.all()

    for(let data of allRowData.slice(1))// slice(1)=> to skip the header row by slicing the array
    {
        console.log((await data.locator('td').allInnerTexts()).join('\t'))
    }

    //print the book if author is 'mukesh'
    console.log('books written by mukesh')
    let count:number=0
     for(let data of allRowData.slice(1))
    {
        const cells:String[]=await data.locator('td').allInnerTexts();
        if(cells[1]==='Mukesh'){
            console.log(cells[0])
            count++;
        }
    }
    console.log("No.of books written by mukesh: ",count)
    expect(count).toBe(2)

    //calculate total price of books
    let totalPrice:number=0;
     for(let data of allRowData.slice(1))// slice(1)=> to skip the header row by slicing the array
    {
        const cells=await data.locator('td').allInnerTexts();
        const price=cells[3]
        totalPrice=totalPrice+parseInt(price)
    }
    console.log(totalPrice)
    expect(totalPrice).toBe(7100) //Assertion
})