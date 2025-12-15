sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], function (Controller, JSONModel, MessageToast, UIComponent) {
    "use strict";

    return Controller.extend("com.kaar.ehsmportal.controller.Login", {

        onInit: function () {
            // Create a JSON model for login data
            var oLoginModel = new JSONModel({
                EmployeeId: "",
                Password: ""
            });
            this.getView().setModel(oLoginModel, "login");
        },

        onLoginPress: function () {
            var oViewModel = this.getView().getModel("login");
            var sEmployeeId = oViewModel.getProperty("/EmployeeId");
            var sPassword = oViewModel.getProperty("/Password");
            var oODataModel = this.getOwnerComponent().getModel(); // Get the default OData model

            if (!sEmployeeId || !sPassword) {
                MessageToast.show("Please enter both Employee ID and Password.");
                return;
            }

            // Construct the OData URL for login
            // Using LoginSet as per new metadata
            var sPath = oODataModel.createKey("/LoginSet", {
                EmployeeId: sEmployeeId,
                Password: sPassword
            });

            // Call the OData service
            oODataModel.read(sPath, {
                success: function (oData, oResponse) {
                    if (oData.Status === "Success") {
                        MessageToast.show("Login Successful!");
                        // Navigate to the main app/dashboard
                        UIComponent.getRouterFor(this).navTo("dashboard", {
                            employeeId: sEmployeeId // Pass employee ID to the dashboard
                        }, true);
                    } else {
                        MessageToast.show("Invalid Employee ID or Password.");
                        // Optionally clear password field
                        oViewModel.setProperty("/Password", "");
                    }
                }.bind(this),
                error: function (oError) {
                    // Try to parse error message
                    var sMsg = "Error during login. Please try again.";
                    try {
                        var oBody = JSON.parse(oError.responseText);
                        sMsg = oBody.error.message.value;
                    } catch (e) {
                        // ignore
                    }
                    MessageToast.show(sMsg);
                    oViewModel.setProperty("/Password", ""); // Clear password on error
                    console.error("Login OData Error:", oError);
                }
            });
        }
    });
});
