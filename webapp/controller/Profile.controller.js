sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast"
], function (Controller, JSONModel, UIComponent, MessageToast) {
    "use strict";

    return Controller.extend("com.kaar.ehsmportal.controller.Profile", {
        onInit: function () {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("profile").attachPatternMatched(this._onObjectMatched, this);
            this.getView().setModel(new JSONModel(), "profileData"); // Local JSON model to hold profile data
        },

        _onObjectMatched: function (oEvent) {
            var sEmployeeId = oEvent.getParameter("arguments").employeeId;
            var oODataModel = this.getOwnerComponent().getModel();
            var oView = this.getView();

            // Create the path for the Profile entity
            // Using ProfileSet as per OData metadata
            var sPath = oODataModel.createKey("/ProfileSet", {
                EmployeeId: sEmployeeId
            });

            // Read profile data
            oODataModel.read(sPath, {
                success: function (oData, oResponse) {
                    oView.getModel("profileData").setData(oData);
                },
                error: function (oError) {
                    MessageToast.show("Error loading profile data.");
                    console.error("Profile OData Error:", oError);
                }
            });
        },

        onNavBack: function () {
            history.go(-1);
        }
    });
});
