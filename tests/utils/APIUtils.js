class APIUtils {
  
    constructor(apiContext, payLoad){
       this.apiContext = apiContext;
       this.payLoad = payLoad;
    }

    async getToken () {
        //login API
    const loginResponse = await this.apiContext.post(
      'https://rahulshettyacademy.com/api/ecom/auth/login',
      {
        data: this.payLoad
      }
    )
    const loginreponseJson = await loginResponse.json();
    const token = loginreponseJson.token;
    console.log(token);
    return token;
  }


  async CreateOrder(orderPayload){
    let repsonse = {};
    repsonse.token = await this.getToken();
     //Order API
     const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/product/get-all-products', {
        data: orderPayload,
        headers: {
          'Authorization': repsonse.token,
          'Content-Type': 'application/json'
        }
      })
    
     const orderResponseJson = await orderResponse.json()
     console.log(orderResponseJson);
     return repsonse;

  }

   async GetOrderCount(){
    let repsonse = {};
    repsonse.token = await this.getToken();
     //Order API
     const orderResponse = await this.apiContext.get('https://rahulshettyacademy.com/api/ecom/user/get-cart-count/620c7bf148767f1f1215d2ca', {
        headers: {
          'Authorization': repsonse.token,
          'Content-Type': 'application/json'
        }
      })
    
     const orderCardResJson = await orderResponse.json()
     console.log(orderCardResJson);
     return orderCardResJson;
  }
}
module.exports ={APIUtils};