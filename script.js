displaydata=(data)=>{
    output=document.getElementById('output')
    output.value+=data
}
removeLastItem=()=>{
    output=document.getElementById('output')
    output.value=output.value.slice(0,-1)

}

deleteData=()=>{
    output=document.getElementById('output')
    output.value=""
    output.placeholder=0
}
calculate=()=>{
    output=document.getElementById('output')
    try{
        // console.log("inside try")
    output.value=eval(output.value)

    }
    catch{
                // console.log("inside catch")

        output.value=""
        output.placeholder="error"
    }
    // finally{
    //             console.log(" operation completed")

    // }

}