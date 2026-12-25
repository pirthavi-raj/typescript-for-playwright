const wait = (ms: number) => new Promise(r => setTimeout(r,ms));

async function loadPage(): Promise<string> {
    await wait(3000);
    return "Home page";
    
}

async function main() {
    console.log("1. start");
    const title = await loadPage();
    console.log(`2. loaded: ${title}`);
    
}

main();
console.log("3. main() was called");