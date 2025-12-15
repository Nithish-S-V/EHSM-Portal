sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, UIComponent, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.kaar.ehsmportal.controller.Incidents", {
        onInit: function () {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("incidents").attachPatternMatched(this._onObjectMatched, this);
            this.getView().setModel(new JSONModel(), "incidents"); // Local JSON model for incidents data
        },

        _onObjectMatched: function (oEvent) {
            var sEmployeeId = oEvent.getParameter("arguments").employeeId;
            var oODataModel = this.getOwnerComponent().getModel();
            var oView = this.getView();

            // Read incidents data using a filter
            // Using IncidentSet as per OData metadata
            oODataModel.read("/IncidentSet", {
                filters: [
                    new Filter("EmployeeId", FilterOperator.EQ, sEmployeeId)
                ],
                success: function (oData, oResponse) {
                    oView.getModel("incidents").setData({ IncidentCollection: oData.results });
                },
                error: function (oError) {
                    MessageToast.show("Error loading incidents data.");
                    console.error("Incidents OData Error:", oError);
                }
            });
        },

        onNavBack: function () {
            history.go(-1);
        }
    });
});
