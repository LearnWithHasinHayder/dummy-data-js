import {faker} from '@faker-js/faker';
import fs from 'fs'
// const name = faker.person.firstName() + " " + faker.person.lastName()
// const email = faker.internet.exampleEmail()
// const phoneNumber = faker.phone.number({ style: 'international' })
// const year = faker.number.int({min:1900, max:2010})
// const price = faker.number.int({min:10, max:20})
// const title = faker.lorem.words(3)
// console.log(name, email, phoneNumber, year, price, title)

let sql = "INSERT INTO books (id, name, author, year, genre, price) VALUES \n"
const limit = 100000
const lineCheck = limit-1
for(let i=1; i<limit;i++){
    const id = i
    const name = faker.lorem.words(3)
    const author = faker.person.fullName()
    const year = faker.number.int({min:1900, max:2000})
    const price = faker.number.int({min:5, max:20})
    const genre = faker.helpers.arrayElement(['Science Fiction','Rommance','Thriller','Detective','Adventure'])

    sql += `("${id}", "${name}","${author}","${year}","${genre}", "${price}")`
    if(i<lineCheck){
        sql +=",\n"
    }else{
        sql += ";\n"
    }
}
// console.log(sql)
fs.writeFileSync("books.sql", sql)

