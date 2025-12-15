sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast"
], function (Controller, JSONModel, UIComponent, MessageToast) {
    "use strict";

    return Controller.extend("com.kaar.ehsmportal.controller.Dashboard", {

        onInit: function () {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("dashboard").attachPatternMatched(this._onObjectMatched, this);
            this.getView().setModel(new JSONModel(), "dashboard"); // Local model for dashboard data
        },

        _onObjectMatched: function (oEvent) {
            var sEmployeeId = oEvent.getParameter("arguments").employeeId;
            this.getView().getModel("dashboard").setProperty("/employeeId", sEmployeeId);
        },

        onNavBack: function () {
            // Check history etc, or just router nav to login
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("login", {}, true);
        },

        onNavToProfile: function () {
            var sEmployeeId = this.getView().getModel("dashboard").getProperty("/employeeId");
            // Placeholder until route is defined
            MessageToast.show("Navigating to Profile for ID: " + sEmployeeId + " (Route not yet implemented)");
            /*
            UIComponent.getRouterFor(this).navTo("profile", {
                employeeId: sEmployeeId
            });
            */
        },

        onNavToIncidents: function () {
            var sEmployeeId = this.getView().getModel("dashboard").getProperty("/employeeId");
            MessageToast.show("Navigating to Incidents for ID: " + sEmployeeId + " (Route not yet implemented)");
            /*
            UIComponent.getRouterFor(this).navTo("incidents", {
                employeeId: sEmployeeId
            });
            */
        },

        onNavToRisks: function () {
            var sEmployeeId = this.getView().getModel("dashboard").getProperty("/employeeId");
            MessageToast.show("Navigating to Risks for ID: " + sEmployeeId + " (Route not yet implemented)");
            /*
            UIComponent.getRouterFor(this).navTo("risks", {
                employeeId: sEmployeeId
            });
            */
        }
    });
});
