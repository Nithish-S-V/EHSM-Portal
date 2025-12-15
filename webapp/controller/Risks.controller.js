sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, UIComponent, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.kaar.ehsmportal.controller.Risks", {
        onInit: function () {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("risks").attachPatternMatched(this._onObjectMatched, this);
            this.getView().setModel(new JSONModel(), "risks"); // Local JSON model for risks data
        },

        _onObjectMatched: function (oEvent) {
            var sEmployeeId = oEvent.getParameter("arguments").employeeId;
            var oODataModel = this.getOwnerComponent().getModel();
            var oView = this.getView();

            // Read risks data using a filter
            // Using RiskSet as per OData metadata
            oODataModel.read("/RiskSet", {
                filters: [
                    new Filter("EmployeeId", FilterOperator.EQ, sEmployeeId)
                ],
                success: function (oData, oResponse) {
                    oView.getModel("risks").setData({ RiskCollection: oData.results });
                },
                error: function (oError) {
                    MessageToast.show("Error loading risks data.");
                    console.error("Risks OData Error:", oError);
                }
            });
        },

        onNavBack: function () {
            history.go(-1);
        }
    });
});
