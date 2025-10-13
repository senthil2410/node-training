
export const createAddImage=(files)=>
{
    const fileData=files.map(file=>
    ({
        fileName:file.filename,
        filepath:file.path
    }))

    return fileData;

}