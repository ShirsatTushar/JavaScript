function CountDigits(no)
{
    let iCount = 0
    
  while(no!=0)
  {

    no =Math.floor(no / 10) 
    console.log(no)
    iCount++
  }
  return iCount


    
}




let value = 123
let iret = 0
iret = CountDigits(value)
console.log("Number of digits:"+iret)
