//reducer bản chất là những cái hàm,mục đích của hàm để tính toán trả state mới dựa vào acction
 const initialState={
    count:0,
    status:true,
}
export const reducerCounter:any=(state=initialState,action:any)=>{
    switch (action.type) {
        case "INCREMENT":
            state.count=state.count+1;
            console.log("thực hiện tăng count",state.count);
            return {...state}
        case "reduce":
            state.count=state.count-1;
            console.log("thực hiện giam count",state.count);
            return {...state}
        default:
            return state
    }
}