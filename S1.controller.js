sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("crudapp.controller.S1", {
        onInit() {
               var otbl = this.getView().byId("id_tbl");

               // var oModel = new sap.ui.model.odata.v2.ODataModel
               //             ("https://services.odata.org/V2/Northwind/Northwind.svc/");
              //  this.getView().setModel(oModel);

              var oModel = this.getOwnerComponent().getModel();

                    oModel.read("/Products", {
                        success: function(oData) {
                         console.log(oData.results);
                             },
                     error: function(oError) {
                      console.log(oError);
                 }
});
        
        },
        onRegBtnClick:function(){			        
                if(this.oPopup_openfrgmnt==undefined){				   
                     this.oPopup_openfrgmnt = new sap.ui.xmlfragment("crudapp.view.fragment.regform",this);			           }				
                    this.oPopup_openfrgmnt.open();		
          },
	onSubmit:function(){	
                debugger;
                var odataModel = this.getOwnerComponent().getModel();
                var ID = sap.ui.getCore().byId("id_num").getValue();
                var Name = sap.ui.getCore().byId("id_name").getValue();

                var data = {
                    ID: parseInt(ID),
                    Name: Name
                };
                odataModel.setUseBatch(false);
                odataModel.create("/Products", data, {
                    success: function(data, response){
                        new sap.m.MessageBox.success("Data successfully created");
                    },
                    error: function(error){
                        new sap.m.MessageBox.error("Error while creating the data");
                    }
                });	
               this.oPopup_openfrgmnt.close();

                		
},
                onClose:function(){
                    this.oPopup_openfrgmnt.close();
                },

                onUpdatefrag:function(oEvent){
                    debugger;
                         if(this.oPopupUPDT==undefined){				   
                              this.oPopupUPDT = new sap.ui.xmlfragment("crudapp.view.fragment.update",this);			          
                             }				
                          var rowdata = oEvent.getSource().getBindingContext().getObject(); 
                               sap.ui.getCore().byId("id_updt_num").setValue(rowdata.ID);
                               sap.ui.getCore().byId("id_updt_name").setValue(rowdata.Name);
                             this.oPopupUPDT.open();
                },

                onUpdate:function(){
                    debugger;
                        var oModel = this.getView().getModel();
                       var ID =  sap.ui.getCore().byId("id_updt_num").getValue();
                       var Name =  sap.ui.getCore().byId("id_updt_name").getValue();
                        var oUpdate = {
                            ID: parseInt(ID),
                            Name:Name
                    };
                        var odataModel = this.getOwnerComponent().getModel();
                          odataModel.setUseBatch(false);
                        oModel.update("/Products("+ID+")", oUpdate, {
                                success: function(){
                                   sap.m.MessageToast.show("Product Updated");
                                 },
                                error: function(){
                                        sap.m.MessageToast.show("Update Failed");
                                 }
});
                },

                onUpdateClose:function(){
                        this.oPopupUPDT.close();
                },

                ondelete:function(oEvent){
                    debugger;
                  //    var otbl = this.getView().byId("id_tbl");
                 //     var data = otbl.getBindingContext();

                      var oButton = oEvent.getSource();

                     var oContext = oButton.getBindingContext();
                 
                     var sPath = oContext.getPath();
                    var oModel = this.getOwnerComponent().getModel();
                            oModel.setUseBatch(false);
                              oModel.remove(sPath, {
                                 success: function(){
                                    sap.m.MessageToast.show("Deleted");
                                 },
                                 error: function(){
                                    sap.m.MessageToast.show("Delete Failed");
                                 }
});
                }

    });
});