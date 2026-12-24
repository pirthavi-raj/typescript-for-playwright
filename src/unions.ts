type Env = "dev" | "stagging" | "prod";
const env: Env = "stagging";

function show(text: string | null){
    if(text !== null){
       console.log(text.toUpperCase());
    }
    else{
        console.log("No text found");
    }
}

show("sale");
show(null);