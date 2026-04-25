const {Dashboard} = require('./DashboardPage');
const { test, expect, request } = require('@playwright/test');


class POManager {

  constructor (page)
 {
    this.page=page;
   this.Dashboard = new Dashboard(page);
 }


 getDashboardPage(){
    return this.Dashboard;
 }


}

module.exports ={POManager};