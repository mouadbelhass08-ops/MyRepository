let userName="Andy"
let userAge=45
//console.log("Text",variable) allows you to write to the console
console.log("User Name",userName)
console.log("User Age",userAge)
userName="Andrew"
userAge=21
let userPets=["Cat","Dog"]
var userBalance=1200
const EVERY_DAY_SPENDING=15.3
var everyDaySpendingPerPet=6
var daysSurvived=0
console.log("User Balance",userBalance)
console.log("Every Day Spending",EVERY_DAY_SPENDING)
console.log("Everyday Spending Per Pet",everyDaySpendingPerPet)
console.log("Days Survived",daysSurvived)
while (userBalance>0) {
    let spending=EVERY_DAY_SPENDING+everyDaySpendingPerPet+userPets.length
    userBalance-=spending
    daysSurvived++
}
console.log("User have sufficient money for "+daysSurvived+" days")
userPets.push("Hamster")
userPets.pop()
everyDaySpendingPerPet=2.4
function nameVertical(name) {
    console.log(name)
    for (let i=0;i<name.length;i++) console.log(name[i])
}
console.log(nameVertical("Yourname"))
function code(n) {
    return (n<100 || n>=600) ? "Not a valid code" : console.log(n)
}
console.log(code(121))
function compareVariable(var1,var2) {
    if (var1===var2) console.log("The two variables have the same value and type")
    if (var1==var2) console.log("The two variables have the same value but not the same type")
    else console.log("The two variables do not have the same value nor the same type")
}
console.log(compareVariable(3,"3"))
function fibonacci(n) {
    let a=0
    let b=1
    let c=0
    if (n==0) console.log(0)
    if (n==1) {
        console.log(0)
        console.log(1)
    }
    while (a+b<=n) {
        c=a+b
        console.log(c)
        a=b
        b=c
    }
}
console.log(fibonacci(40))