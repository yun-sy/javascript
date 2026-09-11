function func1() {
    console.log('함수1');
}
function func2() {
    console.log('함수2');
}
function func3() {
    console.log('함수3');
}
export {func2}; // 객체로 리턴 {func2:func2}
export default func3;