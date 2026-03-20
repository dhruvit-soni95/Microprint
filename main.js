(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ "+DhY":
/*!*****************************************************!*\
  !*** ./src/app/components/about/about.component.ts ***!
  \*****************************************************/
/*! exports provided: AboutComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AboutComponent", function() { return AboutComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/email.service */ "cfV7");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./imageSlider/components/imageSlider6/imageSlider6.component */ "RiQS");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");

// import { MatDialog } from '@angular/material/dialog';








class AboutComponent {
    constructor(fb, router, emailservice) {
        this.fb = fb;
        this.router = router;
        this.emailservice = emailservice;
        this.connectwithusForm = this.fb.group({
            name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            company: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            projecttype: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            emailId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            contact: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            message: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required]
        });
        this.slides = [
            { url: '/assets/images/Updated_Images/Asset 121212.png', title: 'beach' },
        ];
    }
    ngOnInit() {
    }
    SendEmail() {
        var name = this.connectwithusForm.value.name;
        var company = this.connectwithusForm.value.company;
        var projecttype = this.connectwithusForm.value.projecttype;
        var emailid = this.connectwithusForm.value.emailId;
        var contact = this.connectwithusForm.value.contact;
        var message = this.connectwithusForm.value.message;
        this.emailservice.sendMail(name, company, projecttype, emailid, contact, message).subscribe((result) => {
            // this.router.navigate(['/home'])
            location.reload();
        }, error => {
            console.log(error);
        });
    }
    changePage(name) {
        if (name == 'grapic_design') {
            this.router.navigate(['/graphic-design']);
        }
        if (name == 'signage_wayfinding') {
            this.router.navigate(['/signage-wayfinding']);
        }
        if (name == 'digital_marketing') {
            this.router.navigate(['/digital-marketing']);
        }
        if (name == 'wideformat_printing') {
            this.router.navigate(['/print-media']);
        }
        if (name == 'print_media') {
            this.router.navigate(['/print-media']);
        }
    }
}
AboutComponent.ɵfac = function AboutComponent_Factory(t) { return new (t || AboutComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"])); };
AboutComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: AboutComponent, selectors: [["app-about"]], decls: 134, vars: 2, consts: [[1, "hide_in_mobile", "about-us", "pb-6"], [1, "slider", 3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "ourvision", "pb-4"], [1, "fsection", "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-5", "mb-4"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 4424242.png", "alt", "", 1, "microprint_img"], [1, "col-lg-6", "pt-4"], [1, "about-content"], [1, "m-0", "what_we_do", "wwd", "heading_fo_mobile2", "pb-4", 2, "color", "rgb(27, 41, 71)", "font-family", "'maermaid' !important"], [1, "border-b", "mb-2", "pb-2", "microprint_discription", 2, "font-family", "'regular', sans-serif !important", "color", "rgb(106, 103, 103)"], [1, "col-lg-2", "col-sm-12"], [1, "col-lg-1"], [1, "col-lg-5", "pt-4"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 525252.png", "alt", "", 1, "microprint_img"], [1, "container-fluid", "contactForm"], [1, "d-flex", "justify-content-center", "align-items-center"], [1, "text-center", 2, "padding-left", "2%", "padding-right", "2%", "font-weight", "600", "font-size", "33px", "background-color", "rgb(198, 209, 156)"], [1, "h3", 2, "font-size", "60px", "font-weight", "600", "font-family", "'regular', sans-serif !important"], [1, "row"], [1, "col-md-6", "mb-3", "main_name"], ["type", "text", "id", "exampleInputEmail1", "placeholder", "Full Name", 1, "form-control", "name"], [1, "col-md-6", "mb-3", "main_email"], ["type", "email", "id", "exampleInputPassword1", "placeholder", "Email Address", 1, "form-control", "emailaddress"], [1, "col-md-6", "mb-3", "main_phone"], ["type", "tel", "id", "exampleInputEmail1", "placeholder", "Phone", 1, "form-control", "phone"], [1, "col-md-6", "mb-3", "main_subject"], ["type", "text", "id", "exampleInputPassword1", "placeholder", "Subject", 1, "form-control", "subject"], [1, "mb-3", "main_msg"], ["rows", "7", "id", "exampleInputPassword1", "placeholder", "Write a Message", 1, "form-control", "message"], [1, "d-flex", "justify-content-center", "align-items-center", "main_div_btn"], ["type", "submit", 1, "btn", "btn-primary", "text-center", "contact_button"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img_122"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 4424242.png", "alt", "", 1, "center_section_mobile_about"], [1, "container-fluid", "pt-5", "pb-4", 2, "margin-top", "0%"], [1, "about-image-box", "mt-6"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-3", "col-sm-12", "mb-4"], [1, "border-b", "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'regular', sans-serif !important"], ["loading", "lazy", "src", "assets/images/image 2 - 2SS - Home Page.png", "alt", "", "width", "300", 1, "hide_in_mobile", 2, "margin-top", "-550px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 525252.png", "alt", "", 1, "center_section_mobile_about_2"], [1, "text-center", 2, "padding-left", "2%", "padding-right", "2%", "font-weight", "600", "font-size", "23px", "background-color", "rgb(198, 209, 156)"], [1, "h3", 2, "font-size", "30px", "font-weight", "600", "font-family", "'regular', sans-serif !important"]], template: function AboutComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider6", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "img", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h2", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "OUR VISION");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, " At Microprint, our vision is to revolutionize visual communication through exceptional graphic design, innovative signage, impactful digital marketing, and high-quality print media. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " We aim to inspire and elevate brands by crafting compelling visual experiences that engage audiences, enhance visibility, and drive success. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, " By embracing creativity and cutting-edge technology, we strive to be the premier choice for businesses seeking to make a lasting impression. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](22, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](24, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "h2", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "OUR MISSION");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, " At MicroPrint, our mission is to empower businesses with innovative graphic design, impactful signage, dynamic digital marketing, and high-quality print media. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, " We are dedicated to delivering creative solutions and exceptional service, ensuring your brand stands out. Our commitment to excellence in signage and wayfinding helps guide and inspire your audience, creating memorable experiences and driving success. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "img", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](40, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](42, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](45, "p", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, " CONNECT WITH US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "p", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](49, " WRITE A MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "form");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](51, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](53, "input", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](55, "input", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](57, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](58, "input", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](60, "input", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](61, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](62, "textarea", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](63, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](64, "button", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, "SEND MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](67, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](68, "section", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](69, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](70, "image-slider6", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](71, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](72, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](73, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](74, "img", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](76, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](77, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](78, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](79, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](80, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](81, "At Microprint, our vision is to revolutionize visual communication through exceptional graphic design, innovative signage, impactful digital marketing, and high-quality print media.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](82, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](83, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](84, " We aim to inspire and elevate brands by crafting compelling visual experiences that engage audiences, enhance visibility, and drive success.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](85, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](86, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](87, " By embracing creativity and cutting-edge technology, we strive to be the premier choice for businesses seeking to make a lasting impression. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](88, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](89, "img", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](90, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](91, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](92, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](93, "img", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](94, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](96, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](97, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](98, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](99, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](100, "At MicroPrint, our mission is to empower businesses with innovative graphic design, impactful signage, dynamic digital marketing, and high-quality print media.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](101, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](102, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](103, " We are dedicated to delivering creative solutions and exceptional service, ensuring your brand stands out. Our commitment to excellence in signage and wayfinding helps guide and inspire your audience, creating memorable experiences and driving success. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](104, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](105, "img", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](106, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](107, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](108, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](109, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](110, "p", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](111, " CONECT WITH US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](112, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](113, "p", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](114, " WRITE A MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](115, "form");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](116, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](117, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](118, "input", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](119, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](120, "input", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](121, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](122, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](123, "input", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](125, "input", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](126, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](127, "textarea", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](128, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](129, "button", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](130, "SEND MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](131, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](132, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](133, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__["HeaderComponent"], _imageSlider_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_5__["ImageSlider6Component"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵangular_packages_forms_forms_y"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgControlStatusGroup"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgForm"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n\r\n\r\n#openModal[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    padding: 10px;\r\n    border: none;\r\n}\r\n\r\n.modal-container[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 3%;\r\n    left: 15%;\r\n    align-self: center;\r\n    width: 100%;\r\n    height: 100%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-containermobile[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 15%;\r\n    \r\n    \r\n    align-self: center;\r\n    width: 90%;\r\n    height: 75%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-content[_ngcontent-%COMP%] {\r\n    background-color: #fff;\r\n    padding: 20px;\r\n    border-radius: 5px;\r\n    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);\r\n    max-width: 1000px;\r\n    width: 100%;\r\n    text-align: center;\r\n}\r\n\r\n.modal-close[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    position: absolute;\r\n    top: 10px;\r\n    right: 10px;\r\n    font-size: 18px;\r\n    color: #555;\r\n}\r\n\r\n.sliderDH[_ngcontent-%COMP%] {\r\n    height: 80px;\r\n    margin: auto;\r\n    position: relative;\r\n    width: 80%;\r\n    display: grid;\r\n    place-items: center;\r\n    overflow: hidden;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    \r\n    width: 1600px !important;\r\n    animation: scroll 40s linear infinite;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%]:hover {\r\n    animation-play-state: paused;\r\n}\r\n\r\n@keyframes scroll {\r\n    0% {\r\n        transform: translateX(0);\r\n    }\r\n\r\n    100% {\r\n        transform: translateX(calc(-250px * 9));\r\n    }\r\n}\r\n\r\n\r\n\r\n.slideDH[_ngcontent-%COMP%] {\r\n    height: 50px;\r\n    width: 150px;\r\n    display: flex;\r\n    align-items: center;\r\n    padding: 15px;\r\n    perspective: 100px;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    transition: transform 1s;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%]:hover {\r\n    transform: translateZ(20px);\r\n}\r\n\r\n\r\n\r\n.esteemed_img_1[_ngcontent-%COMP%] {\r\n    margin-left: -50px;\r\n    padding-top: 50px;\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 600px;\r\n    margin-top: -45px;\r\n    margin-bottom: -50px !important;\r\n    \r\n}\r\n\r\n.home_carousel2[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 10vh !important;\r\n    margin: 0 auto\r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%] {\r\n        width: 100%;\r\n        height: 500px;\r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.carousel2[_ngcontent-%COMP%] {\r\n    height: 20vh;\r\n}\r\n\r\n.ouresteemerclient[_ngcontent-%COMP%] {\r\n    margin-top: -150px;\r\n}\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n.one[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.two[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.three[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.four[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.five[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n@media (max-width:1800) {\r\n\r\n    .stay_update[_ngcontent-%COMP%] {\r\n        padding-top: 2.5%;\r\n    }\r\n\r\n    .center_section[_ngcontent-%COMP%] {\r\n        margin-top: 1.5%;\r\n        width: 100%;\r\n    }\r\n\r\n    .rotated-text[_ngcontent-%COMP%] {\r\n        transform: rotate(-90deg);\r\n        \r\n        \r\n        color: #333;\r\n        font-size: 50px;\r\n        \r\n        margin-top: -9% !important;\r\n        \r\n        margin-left: -350px;\r\n        font-weight: 800;\r\n        \r\n    }\r\n\r\n}\r\n\r\n.slider[_ngcontent-%COMP%] {\r\n    margin-top: -40px !important;\r\n}\r\n\r\n.home_first_image[_ngcontent-%COMP%] {\r\n    max-width: 100%;\r\n    display: table;\r\n    margin: 0px 0 0 0 !important;\r\n    \r\n    padding: 120px 0 80px 0 !important;\r\n    \r\n    \r\n    background: url(\"/assets/images/BACKGROUND - 1.jpg\");\r\n    background-repeat: no-repeat;\r\n    background-size: cover;\r\n}\r\n\r\n.first_image_between_section[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    height: 7%;\r\n    width: 100%;\r\n}\r\n\r\n.first_image_between_section_mobile[_ngcontent-%COMP%] {\r\n    height: 110px;\r\n    width: 100%;\r\n}\r\n\r\n.what_we_do_section_new[_ngcontent-%COMP%] {\r\n    \r\n    padding-top: 100px !important;\r\n    padding-bottom: 100px !important;\r\n}\r\n\r\n.what_we_do_new[_ngcontent-%COMP%] {\r\n    margin-left: 30px;\r\n}\r\n\r\n.asset_9[_ngcontent-%COMP%] {\r\n    height: auto;\r\n    width: auto;\r\n    margin-right: 30px;\r\n}\r\n\r\n.rotated-text[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 50px;\r\n    margin-top: -20%;\r\n    \r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.rotated-text_mobile[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 40px;\r\n    margin-bottom: 20px;\r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.recent-articles-inner_mobile[_ngcontent-%COMP%] {\r\n    margin-left: 50px;\r\n}\r\n\r\n\r\n\r\n.stay_update[_ngcontent-%COMP%] {\r\n    padding-top: 2%;\r\n    \r\n}\r\n\r\n\r\n\r\n.after_top_service_img_mobile[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100px;\r\n}\r\n\r\n.after_top_service_img[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 20%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n\r\n\r\n.about-content[_ngcontent-%COMP%] {\r\n    width: 80% !important;\r\n    margin-left: 5%;\r\n    margin-right: -5%;\r\n    position: relative;\r\n    \r\n    margin-top: 20px;\r\n    \r\n}\r\n\r\n.point_1[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 15%;\r\n    left: -2%;\r\n    width: 20px;\r\n    height: auto;\r\n}\r\n\r\n.about-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;\r\n    \r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%] {\r\n    width: 90% !important;\r\n    position: relative;\r\n    \r\n    margin-top: 20px;\r\n    \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%] {\r\n    \r\n    \r\n\r\n    font-size: 33px;\r\n    \r\n    position: relative;\r\n    width: 90%;\r\n    \r\n    \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%]::before {\r\n    content: url('/assets/images/Updated_Images/Asset 203.png');\r\n    \r\n    position: absolute;\r\n    \r\n    left: -50px;\r\n    \r\n    top: 0;\r\n    \r\n    transform: translateY(4px);\r\n    \r\n    \r\n}\r\n\r\n.point_2[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 15%;\r\n    left: -2%;\r\n    width: 20px;\r\n    height: auto;\r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;\r\n    \r\n}\r\n\r\n\r\n\r\n.microprint_img[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n\r\n\r\n.center_section_mobile[_ngcontent-%COMP%] {\r\n    margin-top: 49%;\r\n}\r\n\r\n.center_section_mobile_about[_ngcontent-%COMP%] {\r\n    margin-top: 20%;\r\n    padding-left: 5%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.center_section_mobile_about_2[_ngcontent-%COMP%] {\r\n    margin-top: 10%;\r\n    padding-left: 5%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.center_section_mobile_img[_ngcontent-%COMP%] {\r\n    \r\n    margin-top: 2%;\r\n}\r\n\r\n.center_section_mobile_img_122[_ngcontent-%COMP%] {\r\n    \r\n    margin-top: 50%;\r\n}\r\n\r\n.top_service_img_index[_ngcontent-%COMP%] {\r\n    z-index: 1;\r\n}\r\n\r\n.full_cover_area[_ngcontent-%COMP%] {\r\n    \r\n    width: 100% !important;\r\n    display: flex;\r\n    \r\n    justify-content: space-between;\r\n    z-index: 0;\r\n    margin-top: -15%;\r\n    \r\n}\r\n\r\n.flink[_ngcontent-%COMP%], .slink[_ngcontent-%COMP%], .tlink[_ngcontent-%COMP%], .folink[_ngcontent-%COMP%], .filink[_ngcontent-%COMP%] {\r\n    padding-left: 10% !important;\r\n    padding-right: 10% !important;\r\n    padding-top: 7% !important;\r\n    padding-bottom: 7% !important;\r\n\r\n    color: white;\r\n}\r\n\r\n.ourvision[_ngcontent-%COMP%] {\r\n    padding-top: 5%;\r\n}\r\n\r\n.contactForm[_ngcontent-%COMP%] {\r\n    padding-top: 5%;\r\n    padding-left: 15%;\r\n    padding-right: 15%;\r\n    padding-bottom: 5%;\r\n}\r\n\r\n.name[_ngcontent-%COMP%], .emailaddress[_ngcontent-%COMP%], .phone[_ngcontent-%COMP%], .subject[_ngcontent-%COMP%] {\r\n    background-color: rgb(232, 232, 211);\r\n    height: 100% !important;\r\n    font-size: 33px;\r\n    padding-top: 3%;\r\n    padding-bottom: 3%;\r\n    border-radius: 5px;\r\n    \r\n    font-family: 'regular', sans-serif !important;\r\n}\r\n\r\n[_ngcontent-%COMP%]::placeholder {\r\n    \r\n    color: #aeaeae !important;\r\n    font-weight: 600;\r\n    opacity: 1;\r\n    \r\n}\r\n\r\n[_ngcontent-%COMP%]:-ms-input-placeholder {\r\n    \r\n    color: #007bff;\r\n}\r\n\r\n[_ngcontent-%COMP%]::-ms-input-placeholder {\r\n    \r\n    color: #007bff;\r\n}\r\n\r\n.message[_ngcontent-%COMP%] {\r\n    background-color: rgb(232, 232, 211);\r\n    height: 100% !important;\r\n    font-size: 33px;\r\n    padding-top: 1%;\r\n    padding-bottom: 1%;\r\n    border-radius: 5px;\r\n}\r\n\r\n.main_div_btn[_ngcontent-%COMP%] {\r\n    padding-top: 2%;\r\n}\r\n\r\n.main_subject[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.main_phone[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.main_msg[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.contact_button[_ngcontent-%COMP%] {\r\n    \r\n\r\n    \r\n    background: linear-gradient(90deg, rgba(168, 176, 86, 0.5) 0%, rgba(84, 120, 17, 0.5) 100%);\r\n\r\n    padding: 10px 85px 10px 85px;\r\n    color: rgb(50, 50, 50);\r\n    font-size: 33px;\r\n    font-weight: 600;\r\n    border: 0;\r\n}\r\n\r\n@media (max-width:700px) {\r\n\r\n    .name[_ngcontent-%COMP%], .emailaddress[_ngcontent-%COMP%], .phone[_ngcontent-%COMP%], .subject[_ngcontent-%COMP%] {\r\n        background-color: rgb(232, 232, 211);\r\n        height: 100% !important;\r\n        font-size: 23px;\r\n        padding-top: 3%;\r\n        padding-bottom: 3%;\r\n        border-radius: 5px;\r\n        \r\n        font-family: 'regular', sans-serif !important;\r\n    }\r\n\r\n\r\n    .message[_ngcontent-%COMP%] {\r\n        background-color: rgb(232, 232, 211);\r\n        height: 100% !important;\r\n        font-size: 23px;\r\n        padding-top: 1%;\r\n        padding-bottom: 1%;\r\n        border-radius: 5px;\r\n    }\r\n\r\n\r\n    .contact_button[_ngcontent-%COMP%] {\r\n        background: linear-gradient(90deg, rgba(168, 176, 86, 0.5) 0%, rgba(84, 120, 17, 0.5) 100%);\r\n        padding: 10px 45px 10px 45px;\r\n        color: rgb(50, 50, 50);\r\n        font-size: 23px;\r\n        font-weight: 600;\r\n        border: 0;\r\n    }\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9hYm91dC9hYm91dC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQWdDRzs7QUFFSDs4REFDOEQ7O0FBRTlEO0lBQ0kscUJBQXFCO0lBQ3JCLGdEQUFnRDtBQUNwRDs7QUFFQTtJQUNJLG9CQUFvQjtJQUNwQiwrQ0FBK0M7QUFDbkQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsaURBQWlEO0FBQ3JEOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGtEQUFrRDtBQUN0RDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0Qiw4Q0FBOEM7QUFDbEQ7O0FBRUE7SUFDSSxxQkFBcUI7QUFDekI7O0FBR0E7SUFDSSxxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxvQkFBb0I7QUFDeEI7O0FBSUE7Ozs7T0FJTzs7QUFFUDtJQUNJLGVBQWU7SUFDZixhQUFhO0lBQ2IsWUFBWTtBQUNoQjs7QUFFQTtJQUNJLGFBQWE7SUFDYixlQUFlO0lBQ2YsT0FBTztJQUNQLFNBQVM7SUFDVCxrQkFBa0I7SUFDbEIsV0FBVztJQUNYLFlBQVk7SUFDWiw4QkFBOEI7SUFDOUIsYUFBYTtBQUNqQjs7QUFJQTtJQUNJLGFBQWE7SUFDYixlQUFlO0lBQ2YsUUFBUTtJQUNSLGNBQWM7SUFDZCxnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLFVBQVU7SUFDVixXQUFXO0lBQ1gsOEJBQThCO0lBQzlCLGFBQWE7QUFDakI7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsYUFBYTtJQUNiLGtCQUFrQjtJQUNsQix1Q0FBdUM7SUFDdkMsaUJBQWlCO0lBQ2pCLFdBQVc7SUFDWCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLFNBQVM7SUFDVCxXQUFXO0lBQ1gsZUFBZTtJQUNmLFdBQVc7QUFDZjs7QUFZQTtJQUNJLFlBQVk7SUFDWixZQUFZO0lBQ1osa0JBQWtCO0lBQ2xCLFVBQVU7SUFDVixhQUFhO0lBQ2IsbUJBQW1CO0lBQ25CLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLGFBQWE7SUFDYiw2QkFBNkI7SUFDN0Isd0JBQXdCO0lBQ3hCLHFDQUFxQztBQUN6Qzs7QUFFQTtJQUNJLDRCQUE0QjtBQUNoQzs7QUFFQTtJQUNJO1FBQ0ksd0JBQXdCO0lBQzVCOztJQUVBO1FBQ0ksdUNBQXVDO0lBQzNDO0FBQ0o7O0FBRUE7OztPQUdPOztBQUVQO0lBQ0ksWUFBWTtJQUNaLFlBQVk7SUFDWixhQUFhO0lBQ2IsbUJBQW1CO0lBQ25CLGFBQWE7SUFDYixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsd0JBQXdCO0FBQzVCOztBQUVBO0lBQ0ksMkJBQTJCO0FBQy9COztBQUVBOzs7OztPQUtPOztBQUdQO0lBQ0ksa0JBQWtCO0lBQ2xCLGlCQUFpQjtBQUNyQjs7QUFHQTtJQUNJLFdBQVc7SUFDWCxhQUFhO0lBQ2IsaUJBQWlCO0lBQ2pCLCtCQUErQjtJQUMvQixtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsdUJBQXVCO0lBQ3ZCO0FBQ0o7O0FBR0E7SUFDSTtRQUNJLFdBQVc7UUFDWCxhQUFhO1FBQ2IsaUJBQWlCO1FBQ2pCLG1CQUFtQjtJQUN2QjtBQUNKOztBQUVBO0lBQ0ksWUFBWTtBQUNoQjs7QUFFQTtJQUNJLGtCQUFrQjtBQUN0Qjs7QUFFQSx3QkFBd0I7O0FBQ3hCLHVCQUF1Qjs7QUFDdkIsTUFBTTs7QUFFTjtJQUNJLDhCQUE4QjtBQUNsQzs7QUFFQTtJQUNJLDhCQUE4QjtBQUNsQzs7QUFFQTtJQUNJLDhCQUE4QjtBQUNsQzs7QUFFQTtJQUNJLDhCQUE4QjtBQUNsQzs7QUFFQTtJQUNJLDhCQUE4QjtBQUNsQzs7QUFFQTs7SUFFSTtRQUNJLGlCQUFpQjtJQUNyQjs7SUFFQTtRQUNJLGdCQUFnQjtRQUNoQixXQUFXO0lBQ2Y7O0lBRUE7UUFDSSx5QkFBeUI7UUFDekIsK0JBQStCO1FBQy9CLGtFQUFrRTtRQUNsRSxXQUFXO1FBQ1gsZUFBZTtRQUNmLGtDQUFrQztRQUNsQywwQkFBMEI7UUFDMUIsbUNBQW1DO1FBQ25DLG1CQUFtQjtRQUNuQixnQkFBZ0I7UUFDaEIscUJBQXFCO0lBQ3pCOztBQUVKOztBQUVBO0lBQ0ksNEJBQTRCO0FBQ2hDOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGNBQWM7SUFDZCw0QkFBNEI7SUFDNUIsa0JBQWtCO0lBQ2xCLGtDQUFrQztJQUNsQyw4QkFBOEI7SUFDOUIscUJBQXFCO0lBQ3JCLG9EQUFvRDtJQUNwRCw0QkFBNEI7SUFDNUIsc0JBQXNCO0FBQzFCOztBQUVBO0lBQ0ksY0FBYztJQUNkLFVBQVU7SUFDVixXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsV0FBVztBQUNmOztBQUVBO0lBQ0ksaUNBQWlDO0lBQ2pDLDZCQUE2QjtJQUM3QixnQ0FBZ0M7QUFDcEM7O0FBRUE7SUFDSSxpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxZQUFZO0lBQ1osV0FBVztJQUNYLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLHlCQUF5QjtJQUN6QiwrQkFBK0I7SUFDL0Isa0VBQWtFO0lBQ2xFLFdBQVc7SUFDWCxlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLHlCQUF5QjtJQUN6QixtQkFBbUI7SUFDbkIsZ0JBQWdCO0lBQ2hCLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLHlCQUF5QjtJQUN6QiwrQkFBK0I7SUFDL0Isa0VBQWtFO0lBQ2xFLFdBQVc7SUFDWCxlQUFlO0lBQ2YsbUJBQW1CO0lBQ25CLG1CQUFtQjtJQUNuQixnQkFBZ0I7SUFDaEIscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBOztPQUVPOztBQUdQO0lBQ0ksZUFBZTtJQUNmLG9DQUFvQztBQUN4Qzs7QUFHQTs7T0FFTzs7QUFFUDtJQUNJLFdBQVc7SUFDWCxhQUFhO0FBQ2pCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFdBQVc7QUFDZjs7QUFHQTs7O09BR087O0FBRVA7SUFDSSxxQkFBcUI7SUFDckIsZUFBZTtJQUNmLGlCQUFpQjtJQUNqQixrQkFBa0I7SUFDbEIsOENBQThDO0lBQzlDLGdCQUFnQjtJQUNoQixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLFNBQVM7SUFDVCxXQUFXO0lBQ1gsWUFBWTtBQUNoQjs7QUFFQTtJQUNJLGdCQUFnQjtJQUNoQixrREFBa0Q7QUFDdEQ7O0FBR0E7SUFDSSxxQkFBcUI7SUFDckIsa0JBQWtCO0lBQ2xCLDhDQUE4QztJQUM5QyxnQkFBZ0I7SUFDaEIsa0RBQWtEO0FBQ3REOztBQUdBO0lBQ0ksaUNBQWlDO0lBQ2pDOzs7MEJBR3NCOztJQUV0QixlQUFlO0lBQ2Ysc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsdUJBQXVCO0lBQ3ZCLHVCQUF1QjtBQUMzQjs7QUFFQTtJQUNJLDJEQUEyRDtJQUMzRCxrQkFBa0I7SUFDbEIsa0JBQWtCO0lBQ2xCLGtDQUFrQztJQUNsQyxXQUFXO0lBQ1gsNkNBQTZDO0lBQzdDLE1BQU07SUFDTix3Q0FBd0M7SUFDeEMsMEJBQTBCO0lBQzFCLHFDQUFxQztJQUNyQyxtRkFBbUY7QUFDdkY7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLFNBQVM7SUFDVCxXQUFXO0lBQ1gsWUFBWTtBQUNoQjs7QUFHQTtJQUNJLGdCQUFnQjtJQUNoQixrREFBa0Q7QUFDdEQ7O0FBRUE7OztPQUdPOztBQUVQO0lBQ0ksV0FBVztBQUNmOztBQUVBOztPQUVPOztBQUdQO0lBQ0ksZUFBZTtBQUNuQjs7QUFFQTtJQUNJLGVBQWU7SUFDZixnQkFBZ0I7SUFDaEIsaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGdCQUFnQjtJQUNoQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxnQ0FBZ0M7SUFDaEMsY0FBYztBQUNsQjs7QUFFQTtJQUNJLGdDQUFnQztJQUNoQyxlQUFlO0FBQ25COztBQUVBO0lBQ0ksVUFBVTtBQUNkOztBQUVBO0lBQ0ksc0NBQXNDO0lBQ3RDLHNCQUFzQjtJQUN0QixhQUFhO0lBQ2Isb0NBQW9DO0lBQ3BDLDhCQUE4QjtJQUM5QixVQUFVO0lBQ1YsZ0JBQWdCO0lBQ2hCLDRCQUE0QjtBQUNoQzs7QUFFQTs7Ozs7SUFLSSw0QkFBNEI7SUFDNUIsNkJBQTZCO0lBQzdCLDBCQUEwQjtJQUMxQiw2QkFBNkI7O0lBRTdCLFlBQVk7QUFDaEI7O0FBTUE7SUFDSSxlQUFlO0FBQ25COztBQUVBO0lBQ0ksZUFBZTtJQUNmLGlCQUFpQjtJQUNqQixrQkFBa0I7SUFDbEIsa0JBQWtCO0FBQ3RCOztBQUVBOzs7O0lBSUksb0NBQW9DO0lBQ3BDLHVCQUF1QjtJQUN2QixlQUFlO0lBQ2YsZUFBZTtJQUNmLGtCQUFrQjtJQUNsQixrQkFBa0I7SUFDbEIsc0NBQXNDO0lBQ3RDLDZDQUE2QztBQUNqRDs7QUFHQTtJQUNJLHlDQUF5QztJQUN6Qyx5QkFBeUI7SUFDekIsZ0JBQWdCO0lBQ2hCLFVBQVU7SUFDVixZQUFZO0FBQ2hCOztBQUVBO0lBQ0ksNEJBQTRCO0lBQzVCLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxtQkFBbUI7SUFDbkIsY0FBYztBQUNsQjs7QUFFQTtJQUNJLG9DQUFvQztJQUNwQyx1QkFBdUI7SUFDdkIsZUFBZTtJQUNmLGVBQWU7SUFDZixrQkFBa0I7SUFDbEIsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksZUFBZTtBQUNuQjs7QUFFQTtJQUNJLDBCQUEwQjtBQUM5Qjs7QUFFQTtJQUNJLDBCQUEwQjtBQUM5Qjs7QUFFQTtJQUNJLDBCQUEwQjtBQUM5Qjs7QUFFQTtJQUNJLHlDQUF5Qzs7SUFFekMsaUdBQWlHO0lBQ2pHLDJGQUEyRjs7SUFFM0YsNEJBQTRCO0lBQzVCLHNCQUFzQjtJQUN0QixlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLFNBQVM7QUFDYjs7QUFJQTs7SUFFSTs7OztRQUlJLG9DQUFvQztRQUNwQyx1QkFBdUI7UUFDdkIsZUFBZTtRQUNmLGVBQWU7UUFDZixrQkFBa0I7UUFDbEIsa0JBQWtCO1FBQ2xCLHNDQUFzQztRQUN0Qyw2Q0FBNkM7SUFDakQ7OztJQUdBO1FBQ0ksb0NBQW9DO1FBQ3BDLHVCQUF1QjtRQUN2QixlQUFlO1FBQ2YsZUFBZTtRQUNmLGtCQUFrQjtRQUNsQixrQkFBa0I7SUFDdEI7OztJQUdBO1FBQ0ksMkZBQTJGO1FBQzNGLDRCQUE0QjtRQUM1QixzQkFBc0I7UUFDdEIsZUFBZTtRQUNmLGdCQUFnQjtRQUNoQixTQUFTO0lBQ2I7QUFDSiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvYWJvdXQvYWJvdXQuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIEBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XHJcbiAgICBzcmM6bG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1NZWRpdW0udHRmXCIpO1xyXG59XHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xyXG59XHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xyXG4gICAgc3JjOmxvY2FsKFwiYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGZcIik7XHJcbn1cclxuLnRvcF9zZXJ2aWNlX2ZvbnRtZWRpdW17XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcclxufVxyXG5oMiB7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDN7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDR7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDV7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDZ7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDF7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn0gKi9cclxuXHJcbi8qIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0ICFpbXBvcnRhbnQ7XHJcbiAgICBzcmM6IHVybChhc3NldHMvZm9udHMvTW9udHNlcnJhdC1NZWRpdW0udHRmKSAhaW1wb3J0YW50OyAqL1xyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE0NUxJR0hULlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTc1Qk9MRC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZWRpdW1zJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTY1TUVESVVNLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNTVSRUdVTEFSLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ21lcm1haWQnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvTWVybWFpZDEwMDEudHRmXCIpO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfZm9udG1lZGl1bSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxufVxyXG5cclxuaDIge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmgzIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNCB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDUge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg2IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuXHJcblxyXG4vKiBAbWVkaWEgKG1heC13aWR0aDogOTkycHgpIHtcclxuICAgICAgICAuZnNlY3Rpb257XHJcbiAgICAgICAgICAgIG1hcmdpbi10b3A6IC02dnc7XHJcbiAgICAgICAgfVxyXG4gICAgfSAqL1xyXG5cclxuI29wZW5Nb2RhbCB7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG59XHJcblxyXG4ubW9kYWwtY29udGFpbmVyIHtcclxuICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB0b3A6IDMlO1xyXG4gICAgbGVmdDogMTUlO1xyXG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuNSk7XHJcbiAgICB6LWluZGV4OiA5OTk5O1xyXG59XHJcblxyXG5cclxuXHJcbi5tb2RhbC1jb250YWluZXJtb2JpbGUge1xyXG4gICAgZGlzcGxheTogbm9uZTtcclxuICAgIHBvc2l0aW9uOiBmaXhlZDtcclxuICAgIHRvcDogMTUlO1xyXG4gICAgLyogbGVmdDogNSU7ICovXHJcbiAgICAvKiByaWdodDogMTUlOyAqL1xyXG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xyXG4gICAgd2lkdGg6IDkwJTtcclxuICAgIGhlaWdodDogNzUlO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjUpO1xyXG4gICAgei1pbmRleDogOTk5OTtcclxufVxyXG5cclxuLm1vZGFsLWNvbnRlbnQge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDAgMTBweCByZ2JhKDAsIDAsIDAsIDAuMyk7XHJcbiAgICBtYXgtd2lkdGg6IDEwMDBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG59XHJcblxyXG4ubW9kYWwtY2xvc2Uge1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxMHB4O1xyXG4gICAgcmlnaHQ6IDEwcHg7XHJcbiAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICBjb2xvcjogIzU1NTtcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5zbGlkZXJESCB7XHJcbiAgICBoZWlnaHQ6IDgwcHg7XHJcbiAgICBtYXJnaW46IGF1dG87XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogODAlO1xyXG4gICAgZGlzcGxheTogZ3JpZDtcclxuICAgIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG59XHJcblxyXG4uc2xpZGUtdHJhY2tESCB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgLyogd2lkdGg6IGNhbGMoMjUwcHggKiAxOCk7ICovXHJcbiAgICB3aWR0aDogMTYwMHB4ICFpbXBvcnRhbnQ7XHJcbiAgICBhbmltYXRpb246IHNjcm9sbCA0MHMgbGluZWFyIGluZmluaXRlO1xyXG59XHJcblxyXG4uc2xpZGUtdHJhY2tESDpob3ZlciB7XHJcbiAgICBhbmltYXRpb24tcGxheS1zdGF0ZTogcGF1c2VkO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNjcm9sbCB7XHJcbiAgICAwJSB7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDApO1xyXG4gICAgfVxyXG5cclxuICAgIDEwMCUge1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWChjYWxjKC0yNTBweCAqIDkpKTtcclxuICAgIH1cclxufVxyXG5cclxuLyogQGtleWZyYW1lcyBzY3JvbGwge1xyXG4gICAgICAgIGZyb20ge3RyYW5zZm9ybTogdHJhbnNsYXRlWCgwcHgpO31cclxuICAgICAgICB0byAgIHt0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwMCUpO31cclxuICAgIH0gKi9cclxuXHJcbi5zbGlkZURIIHtcclxuICAgIGhlaWdodDogNTBweDtcclxuICAgIHdpZHRoOiAxNTBweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgcGFkZGluZzogMTVweDtcclxuICAgIHBlcnNwZWN0aXZlOiAxMDBweDtcclxufVxyXG5cclxuLmltZ0RIIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDFzO1xyXG59XHJcblxyXG4uaW1nREg6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVaKDIwcHgpO1xyXG59XHJcblxyXG4vKiAuZnNlY3Rpb257IFxyXG4gICAgICAgIG1hcmdpbi10b3A6IC0xdmg7IFxyXG4gICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgdmVydGljYWwtYWxpZ246IGF1dG87XHJcbiAgICAgICAgaGVpZ2h0OiAxMDB2aDtcclxuICAgIH0gKi9cclxuXHJcblxyXG4uZXN0ZWVtZWRfaW1nXzEge1xyXG4gICAgbWFyZ2luLWxlZnQ6IC01MHB4O1xyXG4gICAgcGFkZGluZy10b3A6IDUwcHg7XHJcbn1cclxuXHJcblxyXG4uaG9tZV9jYXJvdXNlbCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogNjAwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgIG1hcmdpbi1ib3R0b206IC01MHB4ICFpbXBvcnRhbnQ7XHJcbiAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG59XHJcblxyXG4uaG9tZV9jYXJvdXNlbDIge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwdmggIWltcG9ydGFudDtcclxuICAgIG1hcmdpbjogMCBhdXRvXHJcbn1cclxuXHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDo3MDBweCkge1xyXG4gICAgLmhvbWVfY2Fyb3VzZWwge1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICAgIGhlaWdodDogNTAwcHg7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogLTQ1cHg7XHJcbiAgICAgICAgLyogbWFyZ2luOiAwIGF1dG8gKi9cclxuICAgIH1cclxufVxyXG5cclxuLmNhcm91c2VsMiB7XHJcbiAgICBoZWlnaHQ6IDIwdmg7XHJcbn1cclxuXHJcbi5vdXJlc3RlZW1lcmNsaWVudCB7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTUwcHg7XHJcbn1cclxuXHJcbi8qIC5tb2JpbGVfd2hhdF93ZV9kb3sgKi9cclxuLyogbWFyZ2luLXRvcDogMTYwcHg7ICovXHJcbi8qIH0gKi9cclxuXHJcbi5vbmUge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4udHdvIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLnRocmVlIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDEwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLmZvdXIge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4uZml2ZSB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOjE4MDApIHtcclxuXHJcbiAgICAuc3RheV91cGRhdGUge1xyXG4gICAgICAgIHBhZGRpbmctdG9wOiAyLjUlO1xyXG4gICAgfVxyXG5cclxuICAgIC5jZW50ZXJfc2VjdGlvbiB7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogMS41JTtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgIH1cclxuXHJcbiAgICAucm90YXRlZC10ZXh0IHtcclxuICAgICAgICB0cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xyXG4gICAgICAgIC8qIFJvdGF0ZSB0ZXh0IGJ5IC00NSBkZWdyZWVzICovXHJcbiAgICAgICAgLyogT3B0aW9uYWw6IEFkanVzdCBvdGhlciBwcm9wZXJ0aWVzIGxpa2UgY29sb3IsIGZvbnQtc2l6ZSwgZXRjLiAqL1xyXG4gICAgICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogNTBweDtcclxuICAgICAgICAvKiBwYWRkaW5nLXRvcDogLTU1JSAhaW1wb3J0YW50OyAqL1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC05JSAhaW1wb3J0YW50O1xyXG4gICAgICAgIC8qIG1hcmdpbi1ib3R0b206IDMwJSAhaW1wb3J0YW50OyAqL1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgICAgICAvKiBmb250LXNpemU6IDIwcHg7ICovXHJcbiAgICB9XHJcblxyXG59XHJcblxyXG4uc2xpZGVyIHtcclxuICAgIG1hcmdpbi10b3A6IC00MHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5ob21lX2ZpcnN0X2ltYWdlIHtcclxuICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgIGRpc3BsYXk6IHRhYmxlO1xyXG4gICAgbWFyZ2luOiAwcHggMCAwIDAgIWltcG9ydGFudDtcclxuICAgIC8qIG1hcmdpbjogYXV0bzsgKi9cclxuICAgIHBhZGRpbmc6IDEyMHB4IDAgODBweCAwICFpbXBvcnRhbnQ7XHJcbiAgICAvKiBoZWlnaHQ6IDY1MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICAvKiBtYXgtd2lkdGg6IG5vbmU7ICovXHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIvYXNzZXRzL2ltYWdlcy9CQUNLR1JPVU5EIC0gMS5qcGdcIik7XHJcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxufVxyXG5cclxuLmZpcnN0X2ltYWdlX2JldHdlZW5fc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tdG9wOiAzJTtcclxuICAgIGhlaWdodDogNyU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmZpcnN0X2ltYWdlX2JldHdlZW5fc2VjdGlvbl9tb2JpbGUge1xyXG4gICAgaGVpZ2h0OiAxMTBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4ud2hhdF93ZV9kb19zZWN0aW9uX25ldyB7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiA2MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICBwYWRkaW5nLXRvcDogMTAwcHggIWltcG9ydGFudDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxMDBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4ud2hhdF93ZV9kb19uZXcge1xyXG4gICAgbWFyZ2luLWxlZnQ6IDMwcHg7XHJcbn1cclxuXHJcbi5hc3NldF85IHtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIHdpZHRoOiBhdXRvO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAzMHB4O1xyXG59XHJcblxyXG4ucm90YXRlZC10ZXh0IHtcclxuICAgIHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7XHJcbiAgICAvKiBSb3RhdGUgdGV4dCBieSAtNDUgZGVncmVlcyAqL1xyXG4gICAgLyogT3B0aW9uYWw6IEFkanVzdCBvdGhlciBwcm9wZXJ0aWVzIGxpa2UgY29sb3IsIGZvbnQtc2l6ZSwgZXRjLiAqL1xyXG4gICAgY29sb3I6ICMzMzM7XHJcbiAgICBmb250LXNpemU6IDUwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAtMjAlO1xyXG4gICAgLyogbWFyZ2luLWJvdHRvbTogMjBweDsgKi9cclxuICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgLyogZm9udC1zaXplOiAyMHB4OyAqL1xyXG59XHJcblxyXG4ucm90YXRlZC10ZXh0X21vYmlsZSB7XHJcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xyXG4gICAgLyogUm90YXRlIHRleHQgYnkgLTQ1IGRlZ3JlZXMgKi9cclxuICAgIC8qIE9wdGlvbmFsOiBBZGp1c3Qgb3RoZXIgcHJvcGVydGllcyBsaWtlIGNvbG9yLCBmb250LXNpemUsIGV0Yy4gKi9cclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgZm9udC1zaXplOiA0MHB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgLyogZm9udC1zaXplOiAyMHB4OyAqL1xyXG59XHJcblxyXG4ucmVjZW50LWFydGljbGVzLWlubmVyX21vYmlsZSB7XHJcbiAgICBtYXJnaW4tbGVmdDogNTBweDtcclxufVxyXG5cclxuLyogLmFzc2V0XzE2e1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtMjAlICFpbXBvcnRhbnQ7XHJcbiAgICB9ICovXHJcblxyXG5cclxuLnN0YXlfdXBkYXRlIHtcclxuICAgIHBhZGRpbmctdG9wOiAyJTtcclxuICAgIC8qIHBhZGRpbmctYm90dG9tOiAxNSUgIWltcG9ydGFudDsgKi9cclxufVxyXG5cclxuXHJcbi8qIC5zdGF5X3VwZGF0ZV9uZXd7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogNTBweCAhaW1wb3J0YW50O1xyXG4gICAgfSAqL1xyXG5cclxuLmFmdGVyX3RvcF9zZXJ2aWNlX2ltZ19tb2JpbGUge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMHB4O1xyXG59XHJcblxyXG4uYWZ0ZXJfdG9wX3NlcnZpY2VfaW1nIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAyMCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbiB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuXHJcbi8qIC5wb2ludF8xIHtcclxuICAgICAgICBtYXJnaW4tcmlnaHQ6IDIlO1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtMiUgIWltcG9ydGFudDtcclxuICAgIH0gKi9cclxuXHJcbi5hYm91dC1jb250ZW50IHtcclxuICAgIHdpZHRoOiA4MCUgIWltcG9ydGFudDtcclxuICAgIG1hcmdpbi1sZWZ0OiA1JTtcclxuICAgIG1hcmdpbi1yaWdodDogLTUlO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgLyogQ29udGFpbmVyIHJlbGF0aXZlIHRvIGl0cyBub3JtYWwgcG9zaXRpb24gKi9cclxuICAgIG1hcmdpbi10b3A6IDIwcHg7XHJcbiAgICAvKiBNYXJnaW4gdG8gZ2l2ZSBzb21lIHNwYWNlIGFib3ZlIHRoZSBjb250YWluZXIgKi9cclxufVxyXG5cclxuLnBvaW50XzEge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxNSU7XHJcbiAgICBsZWZ0OiAtMiU7XHJcbiAgICB3aWR0aDogMjBweDtcclxuICAgIGhlaWdodDogYXV0bztcclxufVxyXG5cclxuLmFib3V0LWNvbnRlbnQgcCB7XHJcbiAgICBtYXJnaW4tbGVmdDogLTYlO1xyXG4gICAgLyogSW5kZW50IHRoZSBwYXJhZ3JhcGggdG8gYWNjb21tb2RhdGUgdGhlIGltYWdlICovXHJcbn1cclxuXHJcblxyXG4uYWJvdXQtY29udGVudDIge1xyXG4gICAgd2lkdGg6IDkwJSAhaW1wb3J0YW50O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgLyogQ29udGFpbmVyIHJlbGF0aXZlIHRvIGl0cyBub3JtYWwgcG9zaXRpb24gKi9cclxuICAgIG1hcmdpbi10b3A6IDIwcHg7XHJcbiAgICAvKiBNYXJnaW4gdG8gZ2l2ZSBzb21lIHNwYWNlIGFib3ZlIHRoZSBjb250YWluZXIgKi9cclxufVxyXG5cclxuXHJcbi53d2RkaXNjcmlwdGlvbiB7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiA0MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICAvKiB3aWR0aDogMTMwJSAhaW1wb3J0YW50O1xyXG4gICAgICAgIGhlaWdodDogNTBweDtcclxuICAgICAgICBwYWRkaW5nLWJvdHRvbTogNSUgIWltcG9ydGFudDtcclxuICAgICAgICBmb250LXNpemU6IDIwcHg7ICovXHJcblxyXG4gICAgZm9udC1zaXplOiAzM3B4O1xyXG4gICAgLyogbWFyZ2luLWxlZnQ6IDEwJTsgKi9cclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICAvKiBwYWRkaW5nLXRvcDogMjBweDsgKi9cclxuICAgIC8qIHBhZGRpbmctbGVmdDogMTIlOyAqL1xyXG59XHJcblxyXG4ud3dkZGlzY3JpcHRpb246OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiB1cmwoJy9hc3NldHMvaW1hZ2VzL1VwZGF0ZWRfSW1hZ2VzL0Fzc2V0IDIwMy5wbmcnKTtcclxuICAgIC8qIEFkZCB0aGUgaW1hZ2UgKi9cclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIC8qIFBvc2l0aW9uIHRoZSBpbWFnZSBhYnNvbHV0ZWx5ICovXHJcbiAgICBsZWZ0OiAtNTBweDtcclxuICAgIC8qIEFkanVzdCB0aGUgaG9yaXpvbnRhbCBwb3NpdGlvbiBhcyBuZWVkZWQgKi9cclxuICAgIHRvcDogMDtcclxuICAgIC8qIEFsaWduIHdpdGggdGhlIHRvcCBvZiB0aGUgcGFyYWdyYXBoICovXHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoNHB4KTtcclxuICAgIC8qIEZpbmUtdHVuZSB0aGUgdmVydGljYWwgYWxpZ25tZW50ICovXHJcbiAgICAvKiBBZGp1c3QgdHJhbnNmb3JtIHRyYW5zbGF0ZVkgdmFsdWUgdG8gYWxpZ24gaW1hZ2UgcGVyZmVjdGx5IHdpdGggdGhlIGZpcnN0IGxpbmUgKi9cclxufVxyXG5cclxuLnBvaW50XzIge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxNSU7XHJcbiAgICBsZWZ0OiAtMiU7XHJcbiAgICB3aWR0aDogMjBweDtcclxuICAgIGhlaWdodDogYXV0bztcclxufVxyXG5cclxuXHJcbi5hYm91dC1jb250ZW50MiBwIHtcclxuICAgIG1hcmdpbi1sZWZ0OiAtNiU7XHJcbiAgICAvKiBJbmRlbnQgdGhlIHBhcmFncmFwaCB0byBhY2NvbW1vZGF0ZSB0aGUgaW1hZ2UgKi9cclxufVxyXG5cclxuLyogLnBvaW50XzIge1xyXG4gICAgICAgIG1hcmdpbi1yaWdodDogMSU7XHJcbiAgICAgICAgbWFyZ2luLWxlZnQ6IC00LjIlO1xyXG4gICAgfSAqL1xyXG5cclxuLm1pY3JvcHJpbnRfaW1nIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4vKiAuYWJvdXQtY29udGVudCB7XHJcbiAgICAgICAgd2lkdGg6IDgwJSAhaW1wb3J0YW50O1xyXG4gICAgfSAqL1xyXG5cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGUge1xyXG4gICAgbWFyZ2luLXRvcDogNDklO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fbW9iaWxlX2Fib3V0IHtcclxuICAgIG1hcmdpbi10b3A6IDIwJTtcclxuICAgIHBhZGRpbmctbGVmdDogNSU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZV9hYm91dF8yIHtcclxuICAgIG1hcmdpbi10b3A6IDEwJTtcclxuICAgIHBhZGRpbmctbGVmdDogNSU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZV9pbWcge1xyXG4gICAgLyogbWFyZ2luLXRvcDogLTIlICFpbXBvcnRhbnQ7ICovXHJcbiAgICBtYXJnaW4tdG9wOiAyJTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZV9pbWdfMTIyIHtcclxuICAgIC8qIG1hcmdpbi10b3A6IC0yJSAhaW1wb3J0YW50OyAqL1xyXG4gICAgbWFyZ2luLXRvcDogNTAlO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfaW1nX2luZGV4IHtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5mdWxsX2NvdmVyX2FyZWEge1xyXG4gICAgLyogYmFja2dyb3VuZC1jb2xvcjogcmVkICFpbXBvcnRhbnQ7ICovXHJcbiAgICB3aWR0aDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIC8qIGZsZXgtZGlyZWN0aW9uOiByb3cgIWltcG9ydGFudDsgKi9cclxuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTUlO1xyXG4gICAgLyogaGVpZ2h0OiA4MCUgIWltcG9ydGFudDsgKi9cclxufVxyXG5cclxuLmZsaW5rLFxyXG4uc2xpbmssXHJcbi50bGluayxcclxuLmZvbGluayxcclxuLmZpbGluayB7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwJSAhaW1wb3J0YW50O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLXRvcDogNyUgIWltcG9ydGFudDtcclxuICAgIHBhZGRpbmctYm90dG9tOiA3JSAhaW1wb3J0YW50O1xyXG5cclxuICAgIGNvbG9yOiB3aGl0ZTtcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5vdXJ2aXNpb24ge1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG59XHJcblxyXG4uY29udGFjdEZvcm0ge1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNSU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNSU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogNSU7XHJcbn1cclxuXHJcbi5uYW1lLFxyXG4uZW1haWxhZGRyZXNzLFxyXG4ucGhvbmUsXHJcbi5zdWJqZWN0IHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYigyMzIsIDIzMiwgMjExKTtcclxuICAgIGhlaWdodDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgZm9udC1zaXplOiAzM3B4O1xyXG4gICAgcGFkZGluZy10b3A6IDMlO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDMlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgLyogY29sb3I6IHJnYigyMjIsIDAsIDApICFpbXBvcnRhbnQ7ICovXHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInLCBzYW5zLXNlcmlmICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG46OnBsYWNlaG9sZGVyIHtcclxuICAgIC8qIENocm9tZSwgRmlyZWZveCwgT3BlcmEsIFNhZmFyaSAxMC4xKyAqL1xyXG4gICAgY29sb3I6ICNhZWFlYWUgIWltcG9ydGFudDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgLyogRmlyZWZveCAqL1xyXG59XHJcblxyXG46LW1zLWlucHV0LXBsYWNlaG9sZGVyIHtcclxuICAgIC8qIEludGVybmV0IEV4cGxvcmVyIDEwLTExICovXHJcbiAgICBjb2xvcjogIzAwN2JmZjtcclxufVxyXG5cclxuOjotbXMtaW5wdXQtcGxhY2Vob2xkZXIge1xyXG4gICAgLyogTWljcm9zb2Z0IEVkZ2UgKi9cclxuICAgIGNvbG9yOiAjMDA3YmZmO1xyXG59XHJcblxyXG4ubWVzc2FnZSB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjMyLCAyMzIsIDIxMSk7XHJcbiAgICBoZWlnaHQ6IDEwMCUgIWltcG9ydGFudDtcclxuICAgIGZvbnQtc2l6ZTogMzNweDtcclxuICAgIHBhZGRpbmctdG9wOiAxJTtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxJTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5cclxuLm1haW5fZGl2X2J0biB7XHJcbiAgICBwYWRkaW5nLXRvcDogMiU7XHJcbn1cclxuXHJcbi5tYWluX3N1YmplY3Qge1xyXG4gICAgcGFkZGluZy10b3A6IDElICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5tYWluX3Bob25lIHtcclxuICAgIHBhZGRpbmctdG9wOiAxJSAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4ubWFpbl9tc2cge1xyXG4gICAgcGFkZGluZy10b3A6IDElICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5jb250YWN0X2J1dHRvbiB7XHJcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMTk0LCAxNzgsIDgxKTsgKi9cclxuXHJcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiAtMTBweCAwIDIwcHggcmdiYSgyMDQsIDI1NCwgODYsIDAuNSksIDEwcHggMCAyMHB4IHJnYmEoMTA4LCAxNTUsIDIxLCAwLjUpOyAqL1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCByZ2JhKDE2OCwgMTc2LCA4NiwgMC41KSAwJSwgcmdiYSg4NCwgMTIwLCAxNywgMC41KSAxMDAlKTtcclxuXHJcbiAgICBwYWRkaW5nOiAxMHB4IDg1cHggMTBweCA4NXB4O1xyXG4gICAgY29sb3I6IHJnYig1MCwgNTAsIDUwKTtcclxuICAgIGZvbnQtc2l6ZTogMzNweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBib3JkZXI6IDA7XHJcbn1cclxuXHJcblxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcclxuXHJcbiAgICAubmFtZSxcclxuICAgIC5lbWFpbGFkZHJlc3MsXHJcbiAgICAucGhvbmUsXHJcbiAgICAuc3ViamVjdCB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDIzMiwgMjMyLCAyMTEpO1xyXG4gICAgICAgIGhlaWdodDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjNweDtcclxuICAgICAgICBwYWRkaW5nLXRvcDogMyU7XHJcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDMlO1xyXG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgICAgICAvKiBjb2xvcjogcmdiKDIyMiwgMCwgMCkgIWltcG9ydGFudDsgKi9cclxuICAgICAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInLCBzYW5zLXNlcmlmICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcblxyXG5cclxuICAgIC5tZXNzYWdlIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjMyLCAyMzIsIDIxMSk7XHJcbiAgICAgICAgaGVpZ2h0OiAxMDAlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgZm9udC1zaXplOiAyM3B4O1xyXG4gICAgICAgIHBhZGRpbmctdG9wOiAxJTtcclxuICAgICAgICBwYWRkaW5nLWJvdHRvbTogMSU7XHJcbiAgICAgICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgfVxyXG5cclxuXHJcbiAgICAuY29udGFjdF9idXR0b24ge1xyXG4gICAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgcmdiYSgxNjgsIDE3NiwgODYsIDAuNSkgMCUsIHJnYmEoODQsIDEyMCwgMTcsIDAuNSkgMTAwJSk7XHJcbiAgICAgICAgcGFkZGluZzogMTBweCA0NXB4IDEwcHggNDVweDtcclxuICAgICAgICBjb2xvcjogcmdiKDUwLCA1MCwgNTApO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjNweDtcclxuICAgICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICAgIGJvcmRlcjogMDtcclxuICAgIH1cclxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AboutComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-about',
                templateUrl: './about.component.html',
                styleUrls: ['./about.component.css']
            }]
    }], function () { return [{ type: _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }, { type: src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"] }]; }, null); })();


/***/ }),

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\Microprint\Microprint\Microprint\src\main.ts */"zUnb");


/***/ }),

/***/ "3TxW":
/*!************************************************************************************************************!*\
  !*** ./src/app/components/digital-marketing/imageSlider/components/imageSlider4/imageSlider4.component.ts ***!
  \************************************************************************************************************/
/*! exports provided: ImageSlider4Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider4Component", function() { return ImageSlider4Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider4Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider4Component.ɵfac = function ImageSlider4Component_Factory(t) { return new (t || ImageSlider4Component)(); };
ImageSlider4Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider4Component, selectors: [["image-slider4"]], inputs: { slides: "slides" }, decls: 4, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "center2"]], template: function ImageSlider4Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 28%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -580px;\n  font-size: 80px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 10%;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -20px;\n  font-size: 100px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 18%;\n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n  \n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .leftArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  .rightArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  \n  .leftArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .rightArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px ;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 11%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -450px !important;\n    font-size: 50px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 5% !important;\n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 50px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 15% !important;\n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9kaWdpdGFsLW1hcmtldGluZy9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyNC9pbWFnZVNsaWRlcjQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0Qiw0QkFBNEI7RUFDNUIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFFBQVE7RUFDUiw2QkFBNkI7RUFDN0IsV0FBVztFQUNYLGVBQWU7RUFDZixXQUFXO0VBQ1gsVUFBVTtFQUNWLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixVQUFVO0VBQ1YsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1osVUFBVTtBQUNaOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGdCQUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZUFBZTtFQUNmLFlBQVk7RUFDWixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGVBQWU7RUFDZixrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixlQUFlO0VBQ2YsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixtQkFBbUI7RUFDbkIsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsaUJBQWlCO0VBQ2pCLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsOEJBQThCO0VBQzlCLGdDQUFnQztFQUNoQyxnQkFBZ0I7RUFDaEIsbUJBQW1CO0VBQ25CLGdCQUFnQjs7QUFFbEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsOENBQThDO0FBQ2hEOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRTtJQUNFLFdBQVc7SUFDWCxZQUFZO0lBQ1osbUJBQW1CO0lBQ25CLHNCQUFzQjtJQUN0QixpQ0FBaUM7RUFDbkM7RUFDQTtJQUNFLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0UsYUFBYTtFQUNmO0VBQ0E7SUFDRSxhQUFhO0VBQ2Y7RUFDQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLDZCQUE2QjtJQUM3QixVQUFVO0lBQ1YsZUFBZTtJQUNmLFdBQVc7SUFDWCxVQUFVO0lBQ1YsZUFBZTtFQUNqQjtFQUNBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFlBQVk7SUFDWixlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCO0VBQ0E7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixtQkFBbUI7RUFDckI7RUFDQTtJQUNFLFlBQVk7SUFDWixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQiw2QkFBNkI7RUFDL0I7O0VBRUE7SUFDRSw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLHNCQUFzQjtJQUN0QiwyQkFBMkI7SUFDM0IsOEJBQThCO0lBQzlCLDBCQUEwQjtFQUM1Qjs7RUFFQTtJQUNFLDJCQUEyQjtJQUMzQiwwQkFBMEI7SUFDMUIsNkJBQTZCO0lBQzdCLHlDQUF5QztJQUN6QywyQ0FBMkM7SUFDM0MsMkJBQTJCO0lBQzNCLDhCQUE4QjtJQUM5QiwyQkFBMkI7RUFDN0I7O0FBRUYiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2RpZ2l0YWwtbWFya2V0aW5nL2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXI0L2ltYWdlU2xpZGVyNC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgbWFyZ2luLXRvcDogLTUwcHggIWltcG9ydGFudDtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAxMDAlO1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDYwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IDEwNXB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogNDBweDtcbn1cblxuLnNsaWRldGV4dCB7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIG1hcmdpbi1sZWZ0OiAyOCU7XG4gIC8qIG1hcmdpbjogYXV0bzsgKi9cbn1cblxuLmNlbnRlciB7XG4gIGFsaWduLXNlbGY6IGNlbnRlcjtcbn1cblxuLm5hbWUge1xuICBtYXJnaW4tdG9wOiAtNTgwcHg7XG4gIGZvbnQtc2l6ZTogODBweDtcbiAgY29sb3I6ICNmZmY7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxMCU7XG59XG5cbi5uYW1lMiB7XG4gIG1hcmdpbi10b3A6IC0yMHB4O1xuICBmb250LXNpemU6IDEwMHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxOCU7XG5cbn1cblxuXG5AZm9udC1mYWNlIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGZcIik7XG59XG5cbmgyIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICAvKiBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcbiAgc3JjOiB1cmwoYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGYpICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiByZ2IoMTMsIDYyLCA5MikgIWltcG9ydGFudDsgKi9cbn1cblxuaDMge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg0IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDYge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmgxIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG4uY2VudGVyMiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4ubGVmdEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cbi5yaWdodEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcbiAgLnNsaWRlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEzMCU7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbiAgfVxuICAuZG90c0NvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tdG9wOiAtODBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuICBcbiAgLmNlbnRlciB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICAubGVmdEFycm93e1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgLnJpZ2h0QXJyb3d7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICBcbiAgLmxlZnRBcnJvdzJ7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIGxlZnQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG4gIC5yaWdodEFycm93MntcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgcmlnaHQ6IDEycHggO1xuICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICB6LWluZGV4OiAxO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuY2VudGVyMiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMTVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNXB4O1xuICB9XG4gIC5zbGlkZXRleHQyIHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICBtYXJnaW4tbGVmdDogMTElO1xuICAgIC8qIHdpZHRoOiAxMDBweCAhaW1wb3J0YW50OyAqL1xuICB9XG5cbiAgLm5hbWUyMSB7XG4gICAgbWFyZ2luLXRvcDogLTQ1MHB4ICFpbXBvcnRhbnQ7XG4gICAgZm9udC1zaXplOiA1MHB4ICFpbXBvcnRhbnQ7XG4gICAgY29sb3I6ICNmZmYgIWltcG9ydGFudDtcbiAgICBmb250LXdlaWdodDogODAwICFpbXBvcnRhbnQ7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50O1xuICAgIG1hcmdpbi1sZWZ0OiA1JSAhaW1wb3J0YW50O1xuICB9XG5cbiAgLm5hbWUyMiB7XG4gICAgbWFyZ2luLXRvcDogMTBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNTBweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDtcbiAgICBtYXJnaW4tbGVmdDogMTUlICFpbXBvcnRhbnQ7XG4gIH1cblxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider4Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider4',
                templateUrl: './imageSlider4.component.html',
                styleUrls: ['./imageSlider4.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "5OUU":
/*!***********************************************************************!*\
  !*** ./src/app/components/service/imageSlider/imageSlider1.module.ts ***!
  \***********************************************************************/
/*! exports provided: ImageSlider1Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider1Module", function() { return ImageSlider1Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider1/imageSlider1.component */ "VyQX");




class ImageSlider1Module {
}
ImageSlider1Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider1Module });
ImageSlider1Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider1Module_Factory(t) { return new (t || ImageSlider1Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider1Module, { declarations: [_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider1Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider1Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider1Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider1Component"]],
                declarations: [_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider1Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "6XMO":
/*!**************************************************************************************************!*\
  !*** ./src/app/components/contact/imageSlider/components/imageSlider7/imageSlider7.component.ts ***!
  \**************************************************************************************************/
/*! exports provided: ImageSlider7Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider7Component", function() { return ImageSlider7Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider7Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider7Component.ɵfac = function ImageSlider7Component_Factory(t) { return new (t || ImageSlider7Component)(); };
ImageSlider7Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider7Component, selectors: [["image-slider7"]], inputs: { slides: "slides" }, decls: 12, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "name", "h3"], [1, "name2", "h3"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"]], template: function ImageSlider7Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "CONTACT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "CONTACT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 45px;\n  font-style: italic;\n  margin-left: 28%;\n  margin-top: 12%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -30%;\n  font-size: 160px;\n  color: #fff;\n  font-weight: 800;\n  \n  text-align: center;\n  \n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -1%;\n  font-size: 180px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  text-align: center;\n  \n  \n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    background-position: center center;\n  }\n\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n\n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .rightArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .rightArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 11%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -400px !important;\n    font-size: 60px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    text-align: center;\n    \n    \n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 57px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    text-align: center;\n    \n    \n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jb250YWN0L2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXI3L2ltYWdlU2xpZGVyNy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBVztFQUNYLFlBQVk7RUFDWixtQkFBbUI7RUFDbkIsc0JBQXNCO0VBQ3RCLDRCQUE0QjtFQUM1QixpQ0FBaUM7QUFDbkM7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixXQUFXO0VBQ1gsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixRQUFRO0VBQ1IsNkJBQTZCO0VBQzdCLFVBQVU7RUFDVixlQUFlO0VBQ2YsV0FBVztFQUNYLFVBQVU7RUFDVixlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFlBQVk7RUFDWixVQUFVO0FBQ1o7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsWUFBWTtFQUNaLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxZQUFZO0VBQ1osZUFBZTtFQUNmLGtCQUFrQjtFQUNsQixnQkFBZ0I7RUFDaEIsZUFBZTtFQUNmLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixnQkFBZ0I7RUFDaEIsV0FBVztFQUNYLGdCQUFnQjtFQUNoQix5QkFBeUI7RUFDekIsa0JBQWtCO0VBQ2xCLHNCQUFzQjtBQUN4Qjs7QUFFQTtFQUNFLGVBQWU7RUFDZixnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLDhCQUE4QjtFQUM5QixnQ0FBZ0M7RUFDaEMsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtFQUNsQix5QkFBeUI7RUFDekIsc0JBQXNCOztBQUV4Qjs7QUFHQTtFQUNFLDJCQUEyQjtFQUMzQiw4Q0FBOEM7QUFDaEQ7O0FBRUE7RUFDRSwyQkFBMkI7RUFDM0I7O3NDQUVvQztBQUN0Qzs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLGFBQWE7QUFDZjs7QUFFQTtFQUNFLGFBQWE7QUFDZjs7QUFFQTtFQUNFLGFBQWE7QUFDZjs7QUFHQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FvQkc7O0FBRUg7RUFDRTtJQUNFLFdBQVc7SUFDWCxZQUFZO0lBQ1osbUJBQW1CO0lBQ25CLHNCQUFzQjtJQUN0QixrQ0FBa0M7RUFDcEM7O0VBRUE7SUFDRSxhQUFhO0lBQ2IsaUJBQWlCO0lBQ2pCLHVCQUF1QjtFQUN6Qjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLDZCQUE2QjtJQUM3QixVQUFVO0lBQ1YsZUFBZTtJQUNmLFdBQVc7SUFDWCxVQUFVO0lBQ1YsZUFBZTtFQUNqQjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLDZCQUE2QjtJQUM3QixXQUFXO0lBQ1gsZUFBZTtJQUNmLFdBQVc7SUFDWCxVQUFVO0lBQ1YsZUFBZTtFQUNqQjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsa0JBQWtCO0lBQ2xCLG1CQUFtQjtFQUNyQjs7RUFFQTtJQUNFLFlBQVk7SUFDWixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQiw2QkFBNkI7RUFDL0I7O0VBRUE7SUFDRSw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLHNCQUFzQjtJQUN0QiwyQkFBMkI7SUFDM0Isa0JBQWtCO0lBQ2xCLG9DQUFvQztJQUNwQyxnQ0FBZ0M7RUFDbEM7O0VBRUE7SUFDRSwyQkFBMkI7SUFDM0IsMEJBQTBCO0lBQzFCLDZCQUE2QjtJQUM3Qix5Q0FBeUM7SUFDekMsMkNBQTJDO0lBQzNDLDJCQUEyQjtJQUMzQixrQkFBa0I7SUFDbEIsb0NBQW9DO0lBQ3BDLGlDQUFpQztFQUNuQzs7QUFFRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvY29udGFjdC9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyNy9pbWFnZVNsaWRlcjcuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5zbGlkZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XG4gIG1hcmdpbi10b3A6IC01MHB4ICFpbXBvcnRhbnQ7XG4gIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbn1cblxuLnJpZ2h0QXJyb3cge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtNTAlKTtcbiAgcmlnaHQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLmxlZnRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICBsZWZ0OiAzMnB4O1xuICBmb250LXNpemU6IDQ1cHg7XG4gIGNvbG9yOiAjZmZmO1xuICB6LWluZGV4OiAxO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5zbGlkZXIge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGhlaWdodDogMTAwJTtcbiAgei1pbmRleDogMTtcbn1cblxuLmRvdHNDb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBtYXJnaW4tdG9wOiA2MHB4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLmRvdHR0IHtcbiAgbWFyZ2luOiAxMDVweCAzcHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgY29sb3I6IHdoaXRlO1xuICBmb250LXNpemU6IDQwcHg7XG59XG5cbi5zbGlkZXRleHQge1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBtYXJnaW4tbGVmdDogMjglO1xuICBtYXJnaW4tdG9wOiAxMiU7XG4gIC8qIG1hcmdpbjogYXV0bzsgKi9cbn1cblxuLmNlbnRlciB7XG4gIGFsaWduLXNlbGY6IGNlbnRlcjtcbn1cblxuLm5hbWUge1xuICBtYXJnaW4tdG9wOiAtMzAlO1xuICBmb250LXNpemU6IDE2MHB4O1xuICBjb2xvcjogI2ZmZjtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgLyogYWxpZ24taXRlbXM6IGNlbnRlcjsgKi9cbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAvKiBtYXJnaW4tbGVmdDogMzAlOyAqL1xufVxuXG4ubmFtZTIge1xuICBtYXJnaW4tdG9wOiAtMSU7XG4gIGZvbnQtc2l6ZTogMTgwcHg7XG4gIGNvbG9yOiB0cmFuc3BhcmVudDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS13aWR0aDogM3B4O1xuICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZTtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAvKiBhbGlnbi1pdGVtczogY2VudGVyOyAqL1xuICAvKiBtYXJnaW4tbGVmdDogNDIlOyAqL1xuXG59XG5cblxuQGZvbnQtZmFjZSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmXCIpO1xufVxuXG5oMiB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgLyogZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XG4gIHNyYzogdXJsKGFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmKSAhaW1wb3J0YW50O1xuICBjb2xvcjogcmdiKDEzLCA2MiwgOTIpICFpbXBvcnRhbnQ7ICovXG59XG5cbmgzIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNCB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDUge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg2IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oMSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuLmNlbnRlcjIge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4ubGVmdEFycm93MiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG5cbi5yaWdodEFycm93MiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG5cblxuLyogQG1lZGlhIChtaW4td2lkdGg6MTg1MHB4KSB7XG4gIC5uYW1lIHtcbiAgICBwYWRkaW5nLXRvcDogLTEwMCUgIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDEwMHB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW4tbGVmdDogMzglO1xuICB9XG5cbiAgLm5hbWUyIHtcbiAgICBtYXJnaW4tdG9wOiAtMjBweDtcbiAgICBmb250LXNpemU6IDEwMHB4O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHg7XG4gICAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIG1hcmdpbi1sZWZ0OiAzOCU7XG4gIH1cbn0gKi9cblxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcbiAgLnNsaWRlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEzMCU7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlciBjZW50ZXI7XG4gIH1cblxuICAuZG90c0NvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tdG9wOiAtODBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuXG4gIC5jZW50ZXIge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cblxuICAubGVmdEFycm93IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG5cbiAgLnJpZ2h0QXJyb3cge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cblxuICAubGVmdEFycm93MiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIGxlZnQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG5cbiAgLnJpZ2h0QXJyb3cyIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgcmlnaHQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG5cbiAgLmNlbnRlcjIge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcbiAgICBwYWRkaW5nLWxlZnQ6IDE1cHg7XG4gICAgcGFkZGluZy1yaWdodDogMTVweDtcbiAgfVxuXG4gIC5zbGlkZXRleHQyIHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICBtYXJnaW4tbGVmdDogMTElO1xuICAgIC8qIHdpZHRoOiAxMDBweCAhaW1wb3J0YW50OyAqL1xuICB9XG5cbiAgLm5hbWUyMSB7XG4gICAgbWFyZ2luLXRvcDogLTQwMHB4ICFpbXBvcnRhbnQ7XG4gICAgZm9udC1zaXplOiA2MHB4ICFpbXBvcnRhbnQ7XG4gICAgY29sb3I6ICNmZmYgIWltcG9ydGFudDtcbiAgICBmb250LXdlaWdodDogODAwICFpbXBvcnRhbnQ7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIC8qIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDsgKi9cbiAgICAvKiBtYXJnaW4tbGVmdDogOCUgIWltcG9ydGFudDsgKi9cbiAgfVxuXG4gIC5uYW1lMjIge1xuICAgIG1hcmdpbi10b3A6IDEwcHggIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDU3cHggIWltcG9ydGFudDtcbiAgICBjb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHggIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDAgIWltcG9ydGFudDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgLyogYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50OyAqL1xuICAgIC8qIG1hcmdpbi1sZWZ0OiAzNSUgIWltcG9ydGFudDsgKi9cbiAgfVxuXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider7Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider7',
                templateUrl: './imageSlider7.component.html',
                styleUrls: ['./imageSlider7.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "7ZaA":
/*!*********************************************************************!*\
  !*** ./src/app/components/home/imageSlider3/imageSlider3.module.ts ***!
  \*********************************************************************/
/*! exports provided: ImageSlidersmall3Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlidersmall3Module", function() { return ImageSlidersmall3Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider3_imageSlider3_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider3/imageSlider3.component */ "esJi");




class ImageSlidersmall3Module {
}
ImageSlidersmall3Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlidersmall3Module });
ImageSlidersmall3Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlidersmall3Module_Factory(t) { return new (t || ImageSlidersmall3Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlidersmall3Module, { declarations: [_components_imageSlider3_imageSlider3_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider3Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider3_imageSlider3_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider3Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlidersmall3Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider3_imageSlider3_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider3Component"]],
                declarations: [_components_imageSlider3_imageSlider3_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider3Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "AytR":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "Bp/T":
/*!***************************************************************************!*\
  !*** ./src/app/components/print-media/imageSlider/imageSlider5.module.ts ***!
  \***************************************************************************/
/*! exports provided: ImageSlider5Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider5Module", function() { return ImageSlider5Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider5/imageSlider5.component */ "crNr");




class ImageSlider5Module {
}
ImageSlider5Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider5Module });
ImageSlider5Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider5Module_Factory(t) { return new (t || ImageSlider5Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider5Module, { declarations: [_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider5Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider5Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider5Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider5Component"]],
                declarations: [_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider5Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "BuFo":
/*!***************************************************!*\
  !*** ./src/app/components/home/home.component.ts ***!
  \***************************************************/
/*! exports provided: HomeComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HomeComponent", function() { return HomeComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/email.service */ "cfV7");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./imageSlider/components/imageSlider/imageSlider.component */ "iRzA");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");

// import { MatDialog } from '@angular/material/dialog';








class HomeComponent {
    constructor(fb, router, emailservice) {
        this.fb = fb;
        this.router = router;
        this.emailservice = emailservice;
        this.slides = [
            { url: '/assets/images/Updated_Images/colorful-paint-black-background.jpg', title: 'beach' },
        ];
        this.slides2 = [
            { url: '/assets/images/2.png', title: 'beach' },
            { url: '/assets/images/carousel_1.jpg', title: 'beach' },
            { url: '/assets/images/service_background_1.jpg', title: 'beach' },
            { url: '/assets/images/service_background_2.jpg', title: 'beach' }
        ];
        this.slides3 = [
            { url: '/assets/images/stay_update_1.png', title: 'beach1' },
            { url: '/assets/images/stay_update_2.png', title: 'beach1' },
            { url: '/assets/images/service_background_1.jpg', title: 'beach' },
            { url: '/assets/images/service_background_2.jpg', title: 'beach' }
        ];
        this.connectwithusForm = this.fb.group({
            name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            company: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            projecttype: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            emailId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            contact: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            message: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required]
        });
    }
    ngOnInit() {
    }
    SendEmail() {
        var name = this.connectwithusForm.value.name;
        var company = this.connectwithusForm.value.company;
        var projecttype = this.connectwithusForm.value.projecttype;
        var emailid = this.connectwithusForm.value.emailId;
        var contact = this.connectwithusForm.value.contact;
        var message = this.connectwithusForm.value.message;
        this.emailservice.sendMail(name, company, projecttype, emailid, contact, message).subscribe((result) => {
            // this.router.navigate(['/home'])
            location.reload();
        }, error => {
            console.log(error);
        });
    }
    changePage(name) {
        if (name == 'grapic_design') {
            this.router.navigate(['/graphic-design']);
        }
        if (name == 'signage_wayfinding') {
            this.router.navigate(['/signage-wayfinding']);
        }
        if (name == 'digital_marketing') {
            this.router.navigate(['/digital-marketing']);
        }
        if (name == 'wideformat_printing') {
            this.router.navigate(['/print-media']);
        }
        if (name == 'print_media') {
            this.router.navigate(['/print-media']);
        }
    }
}
HomeComponent.ɵfac = function HomeComponent_Factory(t) { return new (t || HomeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"])); };
HomeComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: HomeComponent, selectors: [["app-home"]], decls: 329, vars: 9, consts: [["id", "modalContainer", "tabindex", "-1", "role", "dialog", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "modal-container"], [1, "modal-content"], ["data-dismiss", "modal", 1, "modal-close"], [1, "container", "signageandgraphicdesign2", 2, "padding", "25px"], [1, "row"], [1, "col-md-4", "align-items-center", "text-start", 2, "border-right", "solid 1px rgb(188, 187, 187)"], [1, "text-start", 2, "color", "#bdbbbb", "font-weight", "900", "font-size", "60px"], [2, "font-size", "15px"], [1, "btn", "btn-dark", "rounded-pill"], [1, "m-2"], [1, "col-md-1"], [1, "col-md-7", "text-start", "pl-4"], [1, "", 2, "font-weight", "600"], [1, "mt-2", 2, "font-size", "18px"], [1, "text-center", 3, "formGroup"], [1, "mb-3", "d-flex"], ["for", "", 1, "w-25"], ["name", "name", "type", "text", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["name", "company", "type", "text", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["name", "projecttype", "type", "text", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["name", "emailId", "type", "text", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["name", "contact", "type", "text", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["name", "message", "type", "text", "rows", "3", 1, "w-50", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4", 3, "formControl"], ["type", "submit", 1, "btn", "btn-dark", "rounded-pill", "w-25", 3, "click"], [1, "p-3"], ["id", "modalContainerMobile", "tabindex", "-1", "role", "dialog", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "modal-containermobile"], [1, "text-start", 2, "color", "#bdbbbb", "font-weight", "900", "font-size", "20px"], [1, "text-center"], ["for", "", 1, "w-50"], ["type", "text", 1, "w-75", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4"], ["type", "text", "rows", "3", 1, "w-75", "form-control", 2, "height", "30px", "border-color", "#3d3d3d", "background-color", "#f4f4f4"], ["type", "submit", 1, "btn", "btn-dark", "rounded-pill", "w-75", 2, "color", "white"], [1, "hide_in_mobile", "about-us", "pb-6"], [1, "slider", 3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "pb-4"], [1, "fsection", "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-5", "mb-4"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-17 075444.png", "alt", "", 1, "microprint_img"], [1, "col-lg-6", "pt-4"], [1, "about-content"], [1, "border-b", "mb-2", "pb-2", "microprint_discription", 2, "font-family", "'regular', sans-serif !important", "color", "rgb(106, 103, 103)"], [1, "col-lg-2", "col-sm-12"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 8.png", "alt", "", 1, "first_image_between_section"], [1, "what_we_do_section_new"], [1, "about-image-box"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-3"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 11.png", "alt", "", 1, "hide_in_mobile", "what_we_do_new"], [1, "col-lg-5", "col-sm-12", "mb-4", "mt-8"], [1, "m-0", "what_we_do", "wwd", "heading_fo_mobile2", 2, "color", "rgb(27, 41, 71)", "font-family", "'maermaid' !important"], [1, "about-content2"], [1, "border-b", "mb-2", "pb-2", "whatwedo_discription", "wwddiscription", 2, "font-family", "'regular', sans-serif !important", "color", "rgb(106, 103, 103)"], [1, "col-lg-4", "mt-7"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 9.png", "alt", "", 1, "hide_in_mobile", "asset_9"], [1, "topservice"], [1, "container-fluid", "pb-1", 2, "margin-top", "0px"], [1, "", 2, "font-size", "60px", "font-weight", "700", "font-family", "'maermaid' !important"], [1, "row", "top_service_img_index"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 13.png", "alt", ""], [1, "full_cover_area"], ["routerLink", "/graphic-design", 1, "flink"], ["routerLink", "/signage-wayfinding", 1, "slink"], ["routerLink", "/print-media", 1, "tlink"], ["routerLink", "/print-media", 1, "folink"], ["routerLink", "/digital-marketing", 1, "filink"], [1, "after_top_service_img"], [1, "pb-8", 2, "margin-top", "0px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 14.png", "alt", ""], [1, "backOne_stay_update_home_page"], [1, "stay_update"], [1, "col-md-4"], [1, "rotated-text", 2, "font-weight", "700", "font-family", "'maermaid' !important"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 15.png", "alt", "", 1, "stay_update_img"], [1, "col-md-5"], [1, "mb-4", "pb-1"], [1, "d-flex", "mt-2"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 16.png", "alt", "", 1, "asset_16"], [1, "recent-articles-inner"], [1, "row", "stayupdate_for_big_screen"], [1, "col-lg-12", "mb-4"], [1, "h3", 2, "font-size", "30px", "font-weight", "100", "font-family", "'regular', sans-serif !important"], [1, "", 2, "font-size", "33px", "font-weight", "600", "font-family", "'regular' !important"], [1, "col-md-3"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 17.png", "alt", "", 1, "hide_in_mobile", "stay_update_img_right"], [1, "hide_in_pc", "about-us", "pb-6"], [1, ""], [1, "home_carousel"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_22"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-17 075444.png", "alt", "", 1, "center_section_mobile"], [1, "container-fluid", "pb-4", 2, "margin-top", "0%"], [1, "about-image-box", "mt-6"], [1, "col-lg-3", "col-sm-12", "mb-4"], [1, "border-b", "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'regular', sans-serif !important"], ["loading", "lazy", "src", "assets/images/image 2 - 2SS - Home Page.png", "alt", "", "width", "300", 1, "hide_in_mobile", 2, "margin-top", "-550px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 8.png", "alt", "", 1, "first_image_between_section_mobile"], [1, "whatwedo_mobile"], [1, "col-md-2"], ["loading", "lazy", "src", "assets/images/demo-27.png", "alt", "", 1, "hide_in_mobile"], [1, "col-md-7"], [1, "m-0", "what_we_do", 2, "color", "black", "font-size", "30px", "font-weight", "700", "font-family", "'maermaid' !important"], [1, "col-md-3", "col-sm-12", "mobile_what_we_do"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 9.png", "alt", "", 1, "asset_9"], [1, "container", "pb-2", 2, "margin-top", "50px"], ["loading", "lazy", "src", "assets/images/image 3 - 4ST - Home Page.png", "alt", "", 1, "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/image 4 - 4ST - Home Page.png", "alt", "", 1, "hide_in_mobile"], [1, "why-us"], [1, "why-us-box"], [1, "mb-6", "pb-1", "w-75", "mx-auto"], [1, "m-0", 2, "color", "black", "font-size", "30px", "font-weight", "700", "font-family", "'maermaid' !important"], [1, "row", "mt-3", "top_services_mobile"], [1, "col-md-6", "one"], [1, "d-flex", 3, "click"], ["loading", "lazy", "src", "assets/images/TS - ICON 1.png", "width", "50", "alt", "", 1, "top_1_img"], [1, "pt-2", "px-1", "mobilediscription", 2, "font-weight", "400", "font-family", "'regular',sans-serif !important"], [1, "col-md-4", "two"], ["loading", "lazy", "src", "assets/images/TS - ICON 2.png", "width", "40", "alt", "", 1, "top_1_img"], [1, "col-md-4", "three"], ["loading", "lazy", "src", "assets/images/TS - ICON 5.png", "width", "40", "alt", "", 1, "top_1_img"], [1, "col-md-4", "mt-2", "four"], ["loading", "lazy", "src", "assets/images/TS - ICON 3.png", "width", "40", "alt", "", 1, "top_1_img"], [1, "col-md-4", "mt-2", "five"], [1, "text-center", 3, "click"], [1, "d-flex"], ["loading", "lazy", "src", "assets/images/TS - ICON 4.png", "width", "40", "alt", "", 1, "top_1_img"], [1, "col-md-3", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/image 8 - 4ST - Home Page.png", "alt", "", "width", "200", 1, "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/image 9 - 4ST - Home Page.png", "alt", "", "width", "200", 1, "image_overlay_for_TopService", "hide_in_mobile"], [1, "pb-8", 2, "margin-top", "20px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 14.png", "alt", "", 1, "after_top_service_img_mobile"], [1, "stay_update_new"], [1, "rotated-text_mobile", 2, "font-weight", "700", "font-family", "'maermaid' !important"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 15.png", "alt", "", 1, "stay_update_img_mobile"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 16.png", "alt", "", 1, "asset_16_mobile"], [1, "recent-articles-inner_mobile"], [1, "mobilediscription", 2, "font-size", "20px", "font-family", "'regular', sans-serif !important"], [1, "", 2, "font-size", "30px", "font-weight", "600", "font-family", "'regular' !important"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img"]], template: function HomeComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "span", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "\u00D7");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "Let's Connect ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "Still can\u2019t find what you are looking for?");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](12, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, " We can definitely help you out in person");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, " or over the call! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](16, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](17, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " Just drop by our Main Office or Branch office,");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " Monday to Friday; 9AM to 5PM ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "CALL US TODAY");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "+1 (306) 525 8878 | +1 (587) 524 9592 ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](26, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "h2", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Have a design, print, signage or wayfinding project in mind?");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Simply fill out your details and we will get back to you");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](32, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, " in 5 -10 business days, or even quicker!");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "form", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, "Your Name*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](38, "input", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, "Company*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](42, "input", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, "Project Type*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](46, "input", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](49, "Email ID*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](50, "input", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](51, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, "Contact*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](54, "input", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](55, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "label", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](57, "Your Message*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](58, "textarea", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "button", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_button_click_60_listener() { return ctx.SendEmail(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](61, "SEND");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](62, "p", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](63, "OR Enquire at ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](64, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, "info@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](67, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](68, "span", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](69, "\u00D7");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](71, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](72, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](73, "p", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](74, "Let's Connect ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](76, "Still can\u2019t find what you are looking for?");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](77, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](78, " We can definitely help you out in person");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](79, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](80, " or over the call! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](81, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](82, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](83, " Just drop by our Main Office or Branch office,");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](84, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](85, " Monday to Friday; 9AM to 5PM ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](86, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](87, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](88, "CALL US TODAY");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](89, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](90, "+1 (306) 525 8878 | +1 (587) 524 9592 ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](91, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](92, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "h2", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](94, "Have a design, print, signage or wayfinding project in mind?");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](96, "Simply fill out your details and we will get back to you");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](97, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](98, " in 5 -10 business days, or even quicker!");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](99, "form", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](100, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](101, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](102, "Your Name*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](103, "input", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](104, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](105, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](106, "Company*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](107, "input", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](108, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](109, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](110, "Project Type*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](111, "input", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](112, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](113, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](114, "Email ID*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](115, "input", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](116, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](117, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](118, "Contact*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](119, "input", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](120, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](121, "label", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](122, "Your Message*");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](123, "textarea", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](125, "button", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](126, "SEND");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](127, "p", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](128, "OR Enquire at ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](129, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](130, "info@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](131, "section", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](132, "image-slider", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](133, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](134, "img", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](135, "div", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](136, "div", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](137, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](138, "img", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](139, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](141, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](142, " Microprint is a unique design & fabrication studio with a strong focus on signage and print media which dramatically impacts the perception of each and every individual with respect to the environment & their surroundings. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](143, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](144, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](145, " Most of our print media applications are reflected on Vehicle Decals, flyers, brochures, posters, banners, vinyl graphics, glass graphics, stationary collectibles, cheque printing, magnet decals & apparels. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](146, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](147, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](148, " With a constant growing demand for branding signages, we are proud to have a dedicated team that thrives to create a visual experience in terms of design, fabrication & installation for channel letters, box signs, lit signs, neon signs, and more... ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](149, "div", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](150, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](151, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](152, "div", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](153, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](154, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](156, "img", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](157, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](158, "h2", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](160, "WHAT WE DO.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](161, "div", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](162, "p", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](163, " Our process is basically a journey that begins with ideation & planning, design exploration, design development, mock ups, fabrication, & lastly final product installation. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](164, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](165, "div", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](166, "p", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](167, " We strictly adhere to the brand guidelines set by the company client along with providing a visually appealing product that narrates the brand\u2019s story.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](168, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](169, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](170, "img", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](171, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](172, "img", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](173, "div", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](174, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](175, "p", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](176, "Top Services");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](177, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](178, "img", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](179, "div", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](180, "a", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](181, "a", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](182, "a", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](183, "a", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](184, "a", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](185, "div", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](186, "div", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](187, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](188, "img", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](189, "div", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](190, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](191, "div", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](192, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](193, "TESTIMONIALS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](194, "img", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](195, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](196, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](197, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](198, "img", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](199, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](200, "div", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](201, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](202, "p", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](203, " \"When I started working with Microprint, I gave them VERY specific vision for my branding, and they exceeded every expectation. Not only was their work high-quality from the start, but was so SPEEDY. I ended up adding on more projects because I loved the vision Microprint brought. I've referred mciroprint to other business owners, and can't wait to work with them again!\"");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](204, "p", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](205, " DREAM CLIENT I CEO OF CITY VIEW ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](206, "div", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](207, "img", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](208, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](209, "img", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](210, "section", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](211, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](212, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](213, "div", 87);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](214, "image-slider", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](215, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](216, "img", 89);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](217, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](218, "img", 90);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](219, "div", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](220, "div", 92);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](221, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](222, "div", 93);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](223, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](224, "p", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](225, "Microprint is a unique design & fabrication studio with a strong focus on signage and print media which dramatically impacts the perception of each and every individual with respect to the environment & their surroundings.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](226, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](227, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](228, " Most of our print media applications are reflected on Vehicle Decals, flyers, brochures, posters, banners, vinyl graphics, glass graphics, stationary collectibles, cheque printing, magnet decals & apparels.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](229, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](230, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](231, " With a constant growing demand for branding signages, we are proud to have a dedicated team that thrives to create a visual experience in terms of design, fabrication & installation for channel letters, box signs, lit signs, neon signs, and more... ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](232, "div", 93);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](233, "img", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](234, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](235, "img", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](236, "div", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](237, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](238, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](239, "div", 98);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](240, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](241, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](242, "p", 101);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](243, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](244, "What We Do.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](245, "div", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](246, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](247, "p", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](248, "Our process is basically a journey that begins with ideation & planning, design exploration, design development, mock ups, fabrication, & lastly final product installation. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](249, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](250, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](251, " We strictly adhere to the brand guidelines set by the company / client along with providing a visually appealing product that narrates the brand\u2019s story.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](252, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](253, "img", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](254, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](255, "img", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](256, "div", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](257, "div", 104);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](258, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](259, "div", 98);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](260, "img", 105);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](261, "img", 106);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](262, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](263, "div", 107);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](264, "div", 108);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](265, "div", 109);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](266, "p", 110);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](267, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](268, "Top Services");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](269, "div", 111);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](270, "div", 112);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](271, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](272, "div", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_div_click_272_listener() { return ctx.changePage("grapic_design"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](273, "img", 114);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](274, "p", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](275, " GRAPHIC DESIGN ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](276, "div", 116);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](277, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](278, "div", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_div_click_278_listener() { return ctx.changePage("signage_wayfinding"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](279, "img", 117);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](280, "p", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](281, " SIGNAGE & WAYFINDING ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](282, "div", 118);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](283, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](284, "div", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_div_click_284_listener() { return ctx.changePage("digital_marketing"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](285, "img", 119);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](286, "p", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](287, " DIGITAL MARKETING ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](288, "div", 120);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](289, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](290, "div", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_div_click_290_listener() { return ctx.changePage("wideformat_printing"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](291, "img", 121);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](292, "p", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](293, " WIDEFORMAT PRINTING ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](294, "div", 122);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](295, "div", 123);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function HomeComponent_Template_div_click_295_listener() { return ctx.changePage("print_media"); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](296, "div", 124);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](297, "img", 125);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](298, "p", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](299, " PRINT MEDIA ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](300, "div", 126);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](301, "img", 127);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](302, "img", 128);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](303, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](304, "div", 129);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](305, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](306, "img", 130);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](307, "div", 131);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](308, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](309, "div", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](310, "p", 132);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](311, " TESTIMONIALS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](312, "img", 133);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](313, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](314, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](315, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](316, "img", 134);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](317, "div", 135);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](318, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](319, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](320, "p", 136);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](321, "\"When I started working with Microprint, I gave them VERY specific vision for my branding, and they exceeded every expectation. Not only was their work high-quality from the start, but was so SPEEDY. I ended up adding on more projects because I loved the vision Microprint brought. I've referred mciroprint to other business owners, and can't wait to work with them again!\"");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](322, "p", 137);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](323, " DREAM CLIENT I CEO OF CITY VIEW ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](324, "div", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](325, "img", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](326, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](327, "img", 138);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](328, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.connectwithusForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["name"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["company"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["projecttype"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["emailId"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["contact"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["message"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__["HeaderComponent"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵangular_packages_forms_forms_y"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgControlStatusGroup"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormGroupDirective"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["DefaultValueAccessor"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgControlStatus"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormControlDirective"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgForm"], _imageSlider_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_5__["ImageSliderComponent"], _angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterLinkWithHref"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n\r\n\r\n#openModal[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    padding: 10px;\r\n    border: none;\r\n}\r\n\r\n.modal-container[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 3%;\r\n    left: 15%;\r\n    align-self: center;\r\n    width: 100%;\r\n    height: 100%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-containermobile[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 15%;\r\n    \r\n    \r\n    align-self: center;\r\n    width: 90%;\r\n    height: 75%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-content[_ngcontent-%COMP%] {\r\n    background-color: #fff;\r\n    padding: 20px;\r\n    border-radius: 5px;\r\n    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);\r\n    max-width: 1000px;\r\n    width: 100%;\r\n    text-align: center;\r\n}\r\n\r\n.modal-close[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    position: absolute;\r\n    top: 10px;\r\n    right: 10px;\r\n    font-size: 18px;\r\n    color: #555;\r\n}\r\n\r\n.sliderDH[_ngcontent-%COMP%] {\r\n    height: 80px;\r\n    margin: auto;\r\n    position: relative;\r\n    width: 80%;\r\n    display: grid;\r\n    place-items: center;\r\n    overflow: hidden;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    \r\n    width: 1600px !important;\r\n    animation: scroll 40s linear infinite;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%]:hover {\r\n    animation-play-state: paused;\r\n}\r\n\r\n@keyframes scroll {\r\n    0% {\r\n        transform: translateX(0);\r\n    }\r\n\r\n    100% {\r\n        transform: translateX(calc(-250px * 9));\r\n    }\r\n}\r\n\r\n\r\n\r\n.slideDH[_ngcontent-%COMP%] {\r\n    height: 50px;\r\n    width: 150px;\r\n    display: flex;\r\n    align-items: center;\r\n    padding: 15px;\r\n    perspective: 100px;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    transition: transform 1s;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%]:hover {\r\n    transform: translateZ(20px);\r\n}\r\n\r\n\r\n\r\n.esteemed_img_1[_ngcontent-%COMP%] {\r\n    margin-left: -50px;\r\n    padding-top: 50px;\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 400px;\r\n    margin-top: -45px;\r\n    margin-bottom: -50px !important;\r\n    \r\n}\r\n\r\n.home_carousel2[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 10vh !important;\r\n    margin: 0 auto\r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%] {\r\n        width: 100%;\r\n        height: 500px;\r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.carousel2[_ngcontent-%COMP%] {\r\n    height: 20vh;\r\n}\r\n\r\n.ouresteemerclient[_ngcontent-%COMP%] {\r\n    margin-top: -150px;\r\n}\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n.one[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.two[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.three[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.four[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.five[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n@media (max-width:1800) {\r\n\r\n    .stay_update[_ngcontent-%COMP%] {\r\n        padding-top: 2.5%;\r\n    }\r\n\r\n    .center_section[_ngcontent-%COMP%] {\r\n        margin-top: 1.5%;\r\n        width: 100%;\r\n    }\r\n\r\n    .rotated-text[_ngcontent-%COMP%] {\r\n        transform: rotate(-90deg);\r\n        \r\n        \r\n        color: #333;\r\n        font-size: 50px;\r\n        \r\n        margin-top: -9% !important;\r\n        \r\n        margin-left: -350px;\r\n        font-weight: 800;\r\n        \r\n    }\r\n\r\n}\r\n\r\n.slider[_ngcontent-%COMP%] {\r\n    margin-top: -40px !important;\r\n}\r\n\r\n.home_first_image[_ngcontent-%COMP%] {\r\n    max-width: 100%;\r\n    display: table;\r\n    margin: 0px 0 0 0 !important;\r\n    \r\n    padding: 120px 0 80px 0 !important;\r\n    \r\n    \r\n    background: url(\"/assets/images/BACKGROUND - 1.jpg\");\r\n    background-repeat: no-repeat;\r\n    background-size: cover;\r\n}\r\n\r\n.first_image_between_section[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    height: 7%;\r\n    width: 100%;\r\n}\r\n\r\n.first_image_between_section_mobile[_ngcontent-%COMP%] {\r\n    height: 110px;\r\n    width: 100%;\r\n}\r\n\r\n.first_image_between_section_mobile_22[_ngcontent-%COMP%] {\r\n    height: 110px;\r\n    width: 100%;\r\n    margin-top: 50%;\r\n}\r\n\r\n.what_we_do_section_new[_ngcontent-%COMP%] {\r\n    \r\n    padding-top: 100px !important;\r\n    padding-bottom: 100px !important;\r\n}\r\n\r\n.what_we_do_new[_ngcontent-%COMP%] {\r\n    margin-left: 30px;\r\n}\r\n\r\n.asset_9[_ngcontent-%COMP%] {\r\n    height: auto;\r\n    width: auto;\r\n    margin-right: 30px;\r\n}\r\n\r\n.rotated-text[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 50px;\r\n    margin-top: -20%;\r\n    \r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.rotated-text_mobile[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 40px;\r\n    margin-bottom: 20px;\r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.recent-articles-inner_mobile[_ngcontent-%COMP%] {\r\n    margin-left: 50px;\r\n}\r\n\r\n\r\n\r\n.stay_update[_ngcontent-%COMP%] {\r\n    padding-top: 2%;\r\n    \r\n}\r\n\r\n\r\n\r\n.after_top_service_img_mobile[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100px;\r\n}\r\n\r\n.after_top_service_img[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 20%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n.center_section_22[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    margin-top: 50%;\r\n}\r\n\r\n\r\n\r\n.about-content[_ngcontent-%COMP%] {\r\n    width: 80% !important;\r\n    margin-left: 5%;\r\n    margin-right: -5%;\r\n    position: relative; \r\n    margin-top: 20px;   \r\n}\r\n\r\n.point_1[_ngcontent-%COMP%] {\r\n    position: absolute; \r\n    top: 15%;             \r\n    left: -2%;        \r\n    width: 20px;        \r\n    height: auto;       \r\n}\r\n\r\n.about-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;  \r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%] {\r\n    width: 90% !important;\r\n    position: relative; \r\n    margin-top: 20px;   \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%] {\r\n    \r\n    \r\n\r\n    font-size: 33px;\r\n    \r\n    position: relative;\r\n    width: 90%;\r\n    \r\n    \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%]::before {\r\n    content: url('/assets/images/Updated_Images/Asset 203.png'); \r\n    position: absolute; \r\n    left: -50px; \r\n    top: 0; \r\n    transform: translateY(4px); \r\n    \r\n}\r\n\r\n.point_2[_ngcontent-%COMP%] {\r\n    position: absolute; \r\n    top: 15%;             \r\n    left: -2%;        \r\n    width: 20px;        \r\n    height: auto;       \r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;  \r\n}\r\n\r\n\r\n\r\n.microprint_img[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n\r\n\r\n.center_section_mobile[_ngcontent-%COMP%]{\r\n    margin-top: 0%;\r\n}\r\n\r\n.center_section_mobile_img[_ngcontent-%COMP%]{\r\n    margin-top: -15% !important;\r\n}\r\n\r\n.top_service_img_index[_ngcontent-%COMP%]{\r\n    z-index: 1;\r\n}\r\n\r\n.full_cover_area[_ngcontent-%COMP%]{\r\n    \r\n    width: 100% !important;\r\n    display: flex;\r\n    \r\n    justify-content: space-between;\r\n    z-index: 0;\r\n    margin-top: -15%;\r\n    \r\n}\r\n\r\n.flink[_ngcontent-%COMP%], .slink[_ngcontent-%COMP%], .tlink[_ngcontent-%COMP%], .folink[_ngcontent-%COMP%], .filink[_ngcontent-%COMP%]{\r\n    padding-left: 10% !important;\r\n    padding-right: 10% !important;\r\n    padding-top: 7% !important;\r\n    padding-bottom: 7% !important;\r\n    \r\n    color: white;\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ob21lL2hvbWUuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FnQ0c7O0FBRUg7OERBQzhEOztBQUU5RDtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUlBOzs7O0dBSUc7O0FBRUg7SUFDSSxlQUFlO0lBQ2YsYUFBYTtJQUNiLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsZUFBZTtJQUNmLE9BQU87SUFDUCxTQUFTO0lBQ1Qsa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxZQUFZO0lBQ1osOEJBQThCO0lBQzlCLGFBQWE7QUFDakI7O0FBSUE7SUFDSSxhQUFhO0lBQ2IsZUFBZTtJQUNmLFFBQVE7SUFDUixjQUFjO0lBQ2QsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsV0FBVztJQUNYLDhCQUE4QjtJQUM5QixhQUFhO0FBQ2pCOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGFBQWE7SUFDYixrQkFBa0I7SUFDbEIsdUNBQXVDO0lBQ3ZDLGlCQUFpQjtJQUNqQixXQUFXO0lBQ1gsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGtCQUFrQjtJQUNsQixTQUFTO0lBQ1QsV0FBVztJQUNYLGVBQWU7SUFDZixXQUFXO0FBQ2Y7O0FBWUE7SUFDSSxZQUFZO0lBQ1osWUFBWTtJQUNaLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsYUFBYTtJQUNiLG1CQUFtQjtJQUNuQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsNkJBQTZCO0lBQzdCLHdCQUF3QjtJQUN4QixxQ0FBcUM7QUFDekM7O0FBRUE7SUFDSSw0QkFBNEI7QUFDaEM7O0FBRUE7SUFDSTtRQUNJLHdCQUF3QjtJQUM1Qjs7SUFFQTtRQUNJLHVDQUF1QztJQUMzQztBQUNKOztBQUVBOzs7R0FHRzs7QUFFSDtJQUNJLFlBQVk7SUFDWixZQUFZO0lBQ1osYUFBYTtJQUNiLG1CQUFtQjtJQUNuQixhQUFhO0lBQ2Isa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksV0FBVztJQUNYLHdCQUF3QjtBQUM1Qjs7QUFFQTtJQUNJLDJCQUEyQjtBQUMvQjs7QUFFQTs7Ozs7R0FLRzs7QUFHSDtJQUNJLGtCQUFrQjtJQUNsQixpQkFBaUI7QUFDckI7O0FBR0E7SUFDSSxXQUFXO0lBQ1gsYUFBYTtJQUNiLGlCQUFpQjtJQUNqQiwrQkFBK0I7SUFDL0IsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksV0FBVztJQUNYLHVCQUF1QjtJQUN2QjtBQUNKOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFFQTtJQUNJLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxrQkFBa0I7QUFDdEI7O0FBRUEsd0JBQXdCOztBQUN4Qix1QkFBdUI7O0FBQ3ZCLE1BQU07O0FBRU47SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7O0lBRUk7UUFDSSxpQkFBaUI7SUFDckI7O0lBRUE7UUFDSSxnQkFBZ0I7UUFDaEIsV0FBVztJQUNmOztJQUVBO1FBQ0kseUJBQXlCO1FBQ3pCLCtCQUErQjtRQUMvQixrRUFBa0U7UUFDbEUsV0FBVztRQUNYLGVBQWU7UUFDZixrQ0FBa0M7UUFDbEMsMEJBQTBCO1FBQzFCLG1DQUFtQztRQUNuQyxtQkFBbUI7UUFDbkIsZ0JBQWdCO1FBQ2hCLHFCQUFxQjtJQUN6Qjs7QUFFSjs7QUFFQTtJQUNJLDRCQUE0QjtBQUNoQzs7QUFFQTtJQUNJLGVBQWU7SUFDZixjQUFjO0lBQ2QsNEJBQTRCO0lBQzVCLGtCQUFrQjtJQUNsQixrQ0FBa0M7SUFDbEMsOEJBQThCO0lBQzlCLHFCQUFxQjtJQUNyQixvREFBb0Q7SUFDcEQsNEJBQTRCO0lBQzVCLHNCQUFzQjtBQUMxQjs7QUFFQTtJQUNJLGNBQWM7SUFDZCxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUVBO0lBQ0ksYUFBYTtJQUNiLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGFBQWE7SUFDYixXQUFXO0lBQ1gsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLGlDQUFpQztJQUNqQyw2QkFBNkI7SUFDN0IsZ0NBQWdDO0FBQ3BDOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLFdBQVc7SUFDWCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsK0JBQStCO0lBQy9CLGtFQUFrRTtJQUNsRSxXQUFXO0lBQ1gsZUFBZTtJQUNmLGdCQUFnQjtJQUNoQix5QkFBeUI7SUFDekIsbUJBQW1CO0lBQ25CLGdCQUFnQjtJQUNoQixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsK0JBQStCO0lBQy9CLGtFQUFrRTtJQUNsRSxXQUFXO0lBQ1gsZUFBZTtJQUNmLG1CQUFtQjtJQUNuQixtQkFBbUI7SUFDbkIsZ0JBQWdCO0lBQ2hCLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLGlCQUFpQjtBQUNyQjs7QUFFQTs7R0FFRzs7QUFHSDtJQUNJLGVBQWU7SUFDZixvQ0FBb0M7QUFDeEM7O0FBR0E7O0dBRUc7O0FBRUg7SUFDSSxXQUFXO0lBQ1gsYUFBYTtBQUNqQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsZUFBZTtBQUNuQjs7QUFHQTs7O0dBR0c7O0FBRUg7SUFDSSxxQkFBcUI7SUFDckIsZUFBZTtJQUNmLGlCQUFpQjtJQUNqQixrQkFBa0IsRUFBRSw4Q0FBOEM7SUFDbEUsZ0JBQWdCLElBQUksa0RBQWtEO0FBQzFFOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUixTQUFTO0lBQ1QsV0FBVztJQUNYLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxnQkFBZ0IsR0FBRyxrREFBa0Q7QUFDekU7O0FBR0E7SUFDSSxxQkFBcUI7SUFDckIsa0JBQWtCLEVBQUUsOENBQThDO0lBQ2xFLGdCQUFnQixJQUFJLGtEQUFrRDtBQUMxRTs7QUFHQTtJQUNJLGlDQUFpQztJQUNqQzs7O3NCQUdrQjs7SUFFbEIsZUFBZTtJQUNmLHNCQUFzQjtJQUN0QixrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLHVCQUF1QjtJQUN2Qix1QkFBdUI7QUFDM0I7O0FBRUE7SUFDSSwyREFBMkQsRUFBRSxrQkFBa0I7SUFDL0Usa0JBQWtCLEVBQUUsa0NBQWtDO0lBQ3RELFdBQVcsRUFBRSw2Q0FBNkM7SUFDMUQsTUFBTSxFQUFFLHdDQUF3QztJQUNoRCwwQkFBMEIsRUFBRSxxQ0FBcUM7SUFDakUsbUZBQW1GO0FBQ3ZGOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUixTQUFTO0lBQ1QsV0FBVztJQUNYLFlBQVk7QUFDaEI7O0FBR0E7SUFDSSxnQkFBZ0IsR0FBRyxrREFBa0Q7QUFDekU7O0FBQ0E7OztHQUdHOztBQUVIO0lBQ0ksV0FBVztBQUNmOztBQUVBOztHQUVHOztBQUdIO0lBQ0ksY0FBYztBQUNsQjs7QUFFQTtJQUNJLDJCQUEyQjtBQUMvQjs7QUFFQTtJQUNJLFVBQVU7QUFDZDs7QUFDQTtJQUNJLHNDQUFzQztJQUN0QyxzQkFBc0I7SUFDdEIsYUFBYTtJQUNiLG9DQUFvQztJQUNwQyw4QkFBOEI7SUFDOUIsVUFBVTtJQUNWLGdCQUFnQjtJQUNoQiw0QkFBNEI7QUFDaEM7O0FBRUE7SUFDSSw0QkFBNEI7SUFDNUIsNkJBQTZCO0lBQzdCLDBCQUEwQjtJQUMxQiw2QkFBNkI7O0lBRTdCLFlBQVk7QUFDaEIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2hvbWUvaG9tZS5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcclxuICAgIHNyYzpsb2NhbChcImFzc2V0cy9mb250cy9Nb250c2VycmF0LU1lZGl1bS50dGZcIik7XHJcbn1cclxuXHJcbnAge1xyXG4gICAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XHJcbn1cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbiAgICBzcmM6bG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZlwiKTtcclxufVxyXG4udG9wX3NlcnZpY2VfZm9udG1lZGl1bXtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xyXG59XHJcbmgyIHtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufVxyXG5oM3tcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufVxyXG5oNHtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufVxyXG5oNXtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufVxyXG5oNntcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufVxyXG5oMXtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcclxufSAqL1xyXG5cclxuLyogZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQgIWltcG9ydGFudDtcclxuICAgIHNyYzogdXJsKGFzc2V0cy9mb250cy9Nb250c2VycmF0LU1lZGl1bS50dGYpICFpbXBvcnRhbnQ7ICovXHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTQ1TElHSFQuVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNzVCT0xELlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ21lZGl1bXMnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNjVNRURJVU0uVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAncmVndWxhcic7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE1NVJFR1VMQVIuVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbWVybWFpZCc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9NZXJtYWlkMTAwMS50dGZcIik7XHJcbn1cclxuXHJcbi50b3Bfc2VydmljZV9mb250bWVkaXVtIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxufVxyXG5cclxuXHJcbnAge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG59XHJcblxyXG5oMiB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDMge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg0IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDYge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmgxIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5cclxuXHJcbi8qIEBtZWRpYSAobWF4LXdpZHRoOiA5OTJweCkge1xyXG4gICAgLmZzZWN0aW9ue1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC02dnc7XHJcbiAgICB9XHJcbn0gKi9cclxuXHJcbiNvcGVuTW9kYWwge1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxufVxyXG5cclxuLm1vZGFsLWNvbnRhaW5lciB7XHJcbiAgICBkaXNwbGF5OiBub25lO1xyXG4gICAgcG9zaXRpb246IGZpeGVkO1xyXG4gICAgdG9wOiAzJTtcclxuICAgIGxlZnQ6IDE1JTtcclxuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjUpO1xyXG4gICAgei1pbmRleDogOTk5OTtcclxufVxyXG5cclxuXHJcblxyXG4ubW9kYWwtY29udGFpbmVybW9iaWxlIHtcclxuICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB0b3A6IDE1JTtcclxuICAgIC8qIGxlZnQ6IDUlOyAqL1xyXG4gICAgLyogcmlnaHQ6IDE1JTsgKi9cclxuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBoZWlnaHQ6IDc1JTtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC41KTtcclxuICAgIHotaW5kZXg6IDk5OTk7XHJcbn1cclxuXHJcbi5tb2RhbC1jb250ZW50IHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgYm94LXNoYWRvdzogMCAwIDEwcHggcmdiYSgwLCAwLCAwLCAwLjMpO1xyXG4gICAgbWF4LXdpZHRoOiAxMDAwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG5cclxuLm1vZGFsLWNsb3NlIHtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMTBweDtcclxuICAgIHJpZ2h0OiAxMHB4O1xyXG4gICAgZm9udC1zaXplOiAxOHB4O1xyXG4gICAgY29sb3I6ICM1NTU7XHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG4uc2xpZGVyREgge1xyXG4gICAgaGVpZ2h0OiA4MHB4O1xyXG4gICAgbWFyZ2luOiBhdXRvO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgd2lkdGg6IDgwJTtcclxuICAgIGRpc3BsYXk6IGdyaWQ7XHJcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xyXG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG5cclxuLnNsaWRlLXRyYWNrREgge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIC8qIHdpZHRoOiBjYWxjKDI1MHB4ICogMTgpOyAqL1xyXG4gICAgd2lkdGg6IDE2MDBweCAhaW1wb3J0YW50O1xyXG4gICAgYW5pbWF0aW9uOiBzY3JvbGwgNDBzIGxpbmVhciBpbmZpbml0ZTtcclxufVxyXG5cclxuLnNsaWRlLXRyYWNrREg6aG92ZXIge1xyXG4gICAgYW5pbWF0aW9uLXBsYXktc3RhdGU6IHBhdXNlZDtcclxufVxyXG5cclxuQGtleWZyYW1lcyBzY3JvbGwge1xyXG4gICAgMCUge1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTtcclxuICAgIH1cclxuXHJcbiAgICAxMDAlIHtcclxuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoY2FsYygtMjUwcHggKiA5KSk7XHJcbiAgICB9XHJcbn1cclxuXHJcbi8qIEBrZXlmcmFtZXMgc2Nyb2xsIHtcclxuICAgIGZyb20ge3RyYW5zZm9ybTogdHJhbnNsYXRlWCgwcHgpO31cclxuICAgIHRvICAge3RyYW5zZm9ybTogdHJhbnNsYXRlWCgtMTAwJSk7fVxyXG59ICovXHJcblxyXG4uc2xpZGVESCB7XHJcbiAgICBoZWlnaHQ6IDUwcHg7XHJcbiAgICB3aWR0aDogMTUwcHg7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIHBhZGRpbmc6IDE1cHg7XHJcbiAgICBwZXJzcGVjdGl2ZTogMTAwcHg7XHJcbn1cclxuXHJcbi5pbWdESCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxcztcclxufVxyXG5cclxuLmltZ0RIOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWigyMHB4KTtcclxufVxyXG5cclxuLyogLmZzZWN0aW9ueyBcclxuICAgIG1hcmdpbi10b3A6IC0xdmg7IFxyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIHZlcnRpY2FsLWFsaWduOiBhdXRvO1xyXG4gICAgaGVpZ2h0OiAxMDB2aDtcclxufSAqL1xyXG5cclxuXHJcbi5lc3RlZW1lZF9pbWdfMSB7XHJcbiAgICBtYXJnaW4tbGVmdDogLTUwcHg7XHJcbiAgICBwYWRkaW5nLXRvcDogNTBweDtcclxufVxyXG5cclxuXHJcbi5ob21lX2Nhcm91c2VsIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiA0MDBweDtcclxuICAgIG1hcmdpbi10b3A6IC00NXB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogLTUwcHggIWltcG9ydGFudDtcclxuICAgIC8qIG1hcmdpbjogMCBhdXRvICovXHJcbn1cclxuXHJcbi5ob21lX2Nhcm91c2VsMiB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMTB2aCAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luOiAwIGF1dG9cclxufVxyXG5cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KSB7XHJcbiAgICAuaG9tZV9jYXJvdXNlbCB7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgaGVpZ2h0OiA1MDBweDtcclxuICAgICAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgICAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG4gICAgfVxyXG59XHJcblxyXG4uY2Fyb3VzZWwyIHtcclxuICAgIGhlaWdodDogMjB2aDtcclxufVxyXG5cclxuLm91cmVzdGVlbWVyY2xpZW50IHtcclxuICAgIG1hcmdpbi10b3A6IC0xNTBweDtcclxufVxyXG5cclxuLyogLm1vYmlsZV93aGF0X3dlX2RveyAqL1xyXG4vKiBtYXJnaW4tdG9wOiAxNjBweDsgKi9cclxuLyogfSAqL1xyXG5cclxuLm9uZSB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi50d28ge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4udGhyZWUge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4uZm91ciB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5maXZlIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6MTgwMCkge1xyXG5cclxuICAgIC5zdGF5X3VwZGF0ZSB7XHJcbiAgICAgICAgcGFkZGluZy10b3A6IDIuNSU7XHJcbiAgICB9XHJcblxyXG4gICAgLmNlbnRlcl9zZWN0aW9uIHtcclxuICAgICAgICBtYXJnaW4tdG9wOiAxLjUlO1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgfVxyXG5cclxuICAgIC5yb3RhdGVkLXRleHQge1xyXG4gICAgICAgIHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7XHJcbiAgICAgICAgLyogUm90YXRlIHRleHQgYnkgLTQ1IGRlZ3JlZXMgKi9cclxuICAgICAgICAvKiBPcHRpb25hbDogQWRqdXN0IG90aGVyIHByb3BlcnRpZXMgbGlrZSBjb2xvciwgZm9udC1zaXplLCBldGMuICovXHJcbiAgICAgICAgY29sb3I6ICMzMzM7XHJcbiAgICAgICAgZm9udC1zaXplOiA1MHB4O1xyXG4gICAgICAgIC8qIHBhZGRpbmctdG9wOiAtNTUlICFpbXBvcnRhbnQ7ICovXHJcbiAgICAgICAgbWFyZ2luLXRvcDogLTklICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgLyogbWFyZ2luLWJvdHRvbTogMzAlICFpbXBvcnRhbnQ7ICovXHJcbiAgICAgICAgbWFyZ2luLWxlZnQ6IC0zNTBweDtcclxuICAgICAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgICAgIC8qIGZvbnQtc2l6ZTogMjBweDsgKi9cclxuICAgIH1cclxuXHJcbn1cclxuXHJcbi5zbGlkZXIge1xyXG4gICAgbWFyZ2luLXRvcDogLTQwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLmhvbWVfZmlyc3RfaW1hZ2Uge1xyXG4gICAgbWF4LXdpZHRoOiAxMDAlO1xyXG4gICAgZGlzcGxheTogdGFibGU7XHJcbiAgICBtYXJnaW46IDBweCAwIDAgMCAhaW1wb3J0YW50O1xyXG4gICAgLyogbWFyZ2luOiBhdXRvOyAqL1xyXG4gICAgcGFkZGluZzogMTIwcHggMCA4MHB4IDAgIWltcG9ydGFudDtcclxuICAgIC8qIGhlaWdodDogNjUwcHggIWltcG9ydGFudDsgKi9cclxuICAgIC8qIG1heC13aWR0aDogbm9uZTsgKi9cclxuICAgIGJhY2tncm91bmQ6IHVybChcIi9hc3NldHMvaW1hZ2VzL0JBQ0tHUk9VTkQgLSAxLmpwZ1wiKTtcclxuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG59XHJcblxyXG4uZmlyc3RfaW1hZ2VfYmV0d2Vlbl9zZWN0aW9uIHtcclxuICAgIG1hcmdpbi10b3A6IDMlO1xyXG4gICAgaGVpZ2h0OiA3JTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4uZmlyc3RfaW1hZ2VfYmV0d2Vlbl9zZWN0aW9uX21vYmlsZSB7XHJcbiAgICBoZWlnaHQ6IDExMHB4O1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5maXJzdF9pbWFnZV9iZXR3ZWVuX3NlY3Rpb25fbW9iaWxlXzIyIHtcclxuICAgIGhlaWdodDogMTEwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIG1hcmdpbi10b3A6IDUwJTtcclxufVxyXG5cclxuLndoYXRfd2VfZG9fc2VjdGlvbl9uZXcge1xyXG4gICAgLyogbWFyZ2luLXRvcDogNjBweCAhaW1wb3J0YW50OyAqL1xyXG4gICAgcGFkZGluZy10b3A6IDEwMHB4ICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogMTAwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLndoYXRfd2VfZG9fbmV3IHtcclxuICAgIG1hcmdpbi1sZWZ0OiAzMHB4O1xyXG59XHJcblxyXG4uYXNzZXRfOSB7XHJcbiAgICBoZWlnaHQ6IGF1dG87XHJcbiAgICB3aWR0aDogYXV0bztcclxuICAgIG1hcmdpbi1yaWdodDogMzBweDtcclxufVxyXG5cclxuLnJvdGF0ZWQtdGV4dCB7XHJcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xyXG4gICAgLyogUm90YXRlIHRleHQgYnkgLTQ1IGRlZ3JlZXMgKi9cclxuICAgIC8qIE9wdGlvbmFsOiBBZGp1c3Qgb3RoZXIgcHJvcGVydGllcyBsaWtlIGNvbG9yLCBmb250LXNpemUsIGV0Yy4gKi9cclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgZm9udC1zaXplOiA1MHB4O1xyXG4gICAgbWFyZ2luLXRvcDogLTIwJTtcclxuICAgIC8qIG1hcmdpbi1ib3R0b206IDIwcHg7ICovXHJcbiAgICBtYXJnaW4tbGVmdDogLTM1MHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIC8qIGZvbnQtc2l6ZTogMjBweDsgKi9cclxufVxyXG5cclxuLnJvdGF0ZWQtdGV4dF9tb2JpbGUge1xyXG4gICAgdHJhbnNmb3JtOiByb3RhdGUoLTkwZGVnKTtcclxuICAgIC8qIFJvdGF0ZSB0ZXh0IGJ5IC00NSBkZWdyZWVzICovXHJcbiAgICAvKiBPcHRpb25hbDogQWRqdXN0IG90aGVyIHByb3BlcnRpZXMgbGlrZSBjb2xvciwgZm9udC1zaXplLCBldGMuICovXHJcbiAgICBjb2xvcjogIzMzMztcclxuICAgIGZvbnQtc2l6ZTogNDBweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICBtYXJnaW4tbGVmdDogLTM1MHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIC8qIGZvbnQtc2l6ZTogMjBweDsgKi9cclxufVxyXG5cclxuLnJlY2VudC1hcnRpY2xlcy1pbm5lcl9tb2JpbGUge1xyXG4gICAgbWFyZ2luLWxlZnQ6IDUwcHg7XHJcbn1cclxuXHJcbi8qIC5hc3NldF8xNntcclxuICAgIG1hcmdpbi1sZWZ0OiAtMjAlICFpbXBvcnRhbnQ7XHJcbn0gKi9cclxuXHJcblxyXG4uc3RheV91cGRhdGUge1xyXG4gICAgcGFkZGluZy10b3A6IDIlO1xyXG4gICAgLyogcGFkZGluZy1ib3R0b206IDE1JSAhaW1wb3J0YW50OyAqL1xyXG59XHJcblxyXG5cclxuLyogLnN0YXlfdXBkYXRlX25ld3tcclxuICAgIG1hcmdpbi10b3A6IDUwcHggIWltcG9ydGFudDtcclxufSAqL1xyXG5cclxuLmFmdGVyX3RvcF9zZXJ2aWNlX2ltZ19tb2JpbGUge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMHB4O1xyXG59XHJcblxyXG4uYWZ0ZXJfdG9wX3NlcnZpY2VfaW1nIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAyMCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbiB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uXzIyIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogNTAlO1xyXG59XHJcblxyXG5cclxuLyogLnBvaW50XzEge1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAyJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAtMiUgIWltcG9ydGFudDtcclxufSAqL1xyXG5cclxuLmFib3V0LWNvbnRlbnQge1xyXG4gICAgd2lkdGg6IDgwJSAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDUlO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAtNSU7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7IC8qIENvbnRhaW5lciByZWxhdGl2ZSB0byBpdHMgbm9ybWFsIHBvc2l0aW9uICovXHJcbiAgICBtYXJnaW4tdG9wOiAyMHB4OyAgIC8qIE1hcmdpbiB0byBnaXZlIHNvbWUgc3BhY2UgYWJvdmUgdGhlIGNvbnRhaW5lciAqL1xyXG59XHJcblxyXG4ucG9pbnRfMSB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IFxyXG4gICAgdG9wOiAxNSU7ICAgICAgICAgICAgIFxyXG4gICAgbGVmdDogLTIlOyAgICAgICAgXHJcbiAgICB3aWR0aDogMjBweDsgICAgICAgIFxyXG4gICAgaGVpZ2h0OiBhdXRvOyAgICAgICBcclxufVxyXG5cclxuLmFib3V0LWNvbnRlbnQgcCB7XHJcbiAgICBtYXJnaW4tbGVmdDogLTYlOyAgLyogSW5kZW50IHRoZSBwYXJhZ3JhcGggdG8gYWNjb21tb2RhdGUgdGhlIGltYWdlICovXHJcbn1cclxuXHJcblxyXG4uYWJvdXQtY29udGVudDIge1xyXG4gICAgd2lkdGg6IDkwJSAhaW1wb3J0YW50O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlOyAvKiBDb250YWluZXIgcmVsYXRpdmUgdG8gaXRzIG5vcm1hbCBwb3NpdGlvbiAqL1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDsgICAvKiBNYXJnaW4gdG8gZ2l2ZSBzb21lIHNwYWNlIGFib3ZlIHRoZSBjb250YWluZXIgKi9cclxufVxyXG5cclxuXHJcbi53d2RkaXNjcmlwdGlvbiB7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiA0MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICAvKiB3aWR0aDogMTMwJSAhaW1wb3J0YW50O1xyXG4gICAgaGVpZ2h0OiA1MHB4O1xyXG4gICAgcGFkZGluZy1ib3R0b206IDUlICFpbXBvcnRhbnQ7XHJcbiAgICBmb250LXNpemU6IDIwcHg7ICovXHJcblxyXG4gICAgZm9udC1zaXplOiAzM3B4O1xyXG4gICAgLyogbWFyZ2luLWxlZnQ6IDEwJTsgKi9cclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICAvKiBwYWRkaW5nLXRvcDogMjBweDsgKi9cclxuICAgIC8qIHBhZGRpbmctbGVmdDogMTIlOyAqL1xyXG59XHJcblxyXG4ud3dkZGlzY3JpcHRpb246OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiB1cmwoJy9hc3NldHMvaW1hZ2VzL1VwZGF0ZWRfSW1hZ2VzL0Fzc2V0IDIwMy5wbmcnKTsgLyogQWRkIHRoZSBpbWFnZSAqL1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlOyAvKiBQb3NpdGlvbiB0aGUgaW1hZ2UgYWJzb2x1dGVseSAqL1xyXG4gICAgbGVmdDogLTUwcHg7IC8qIEFkanVzdCB0aGUgaG9yaXpvbnRhbCBwb3NpdGlvbiBhcyBuZWVkZWQgKi9cclxuICAgIHRvcDogMDsgLyogQWxpZ24gd2l0aCB0aGUgdG9wIG9mIHRoZSBwYXJhZ3JhcGggKi9cclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSg0cHgpOyAvKiBGaW5lLXR1bmUgdGhlIHZlcnRpY2FsIGFsaWdubWVudCAqL1xyXG4gICAgLyogQWRqdXN0IHRyYW5zZm9ybSB0cmFuc2xhdGVZIHZhbHVlIHRvIGFsaWduIGltYWdlIHBlcmZlY3RseSB3aXRoIHRoZSBmaXJzdCBsaW5lICovXHJcbn1cclxuXHJcbi5wb2ludF8yIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgXHJcbiAgICB0b3A6IDE1JTsgICAgICAgICAgICAgXHJcbiAgICBsZWZ0OiAtMiU7ICAgICAgICBcclxuICAgIHdpZHRoOiAyMHB4OyAgICAgICAgXHJcbiAgICBoZWlnaHQ6IGF1dG87ICAgICAgIFxyXG59XHJcblxyXG5cclxuLmFib3V0LWNvbnRlbnQyIHAge1xyXG4gICAgbWFyZ2luLWxlZnQ6IC02JTsgIC8qIEluZGVudCB0aGUgcGFyYWdyYXBoIHRvIGFjY29tbW9kYXRlIHRoZSBpbWFnZSAqL1xyXG59XHJcbi8qIC5wb2ludF8yIHtcclxuICAgIG1hcmdpbi1yaWdodDogMSU7XHJcbiAgICBtYXJnaW4tbGVmdDogLTQuMiU7XHJcbn0gKi9cclxuXHJcbi5taWNyb3ByaW50X2ltZyB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLyogLmFib3V0LWNvbnRlbnQge1xyXG4gICAgd2lkdGg6IDgwJSAhaW1wb3J0YW50O1xyXG59ICovXHJcblxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZXtcclxuICAgIG1hcmdpbi10b3A6IDAlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fbW9iaWxlX2ltZ3tcclxuICAgIG1hcmdpbi10b3A6IC0xNSUgIWltcG9ydGFudDtcclxufVxyXG5cclxuLnRvcF9zZXJ2aWNlX2ltZ19pbmRleHtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuLmZ1bGxfY292ZXJfYXJlYXtcclxuICAgIC8qIGJhY2tncm91bmQtY29sb3I6IHJlZCAhaW1wb3J0YW50OyAqL1xyXG4gICAgd2lkdGg6IDEwMCUgIWltcG9ydGFudDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAvKiBmbGV4LWRpcmVjdGlvbjogcm93ICFpbXBvcnRhbnQ7ICovXHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgICB6LWluZGV4OiAwO1xyXG4gICAgbWFyZ2luLXRvcDogLTE1JTtcclxuICAgIC8qIGhlaWdodDogODAlICFpbXBvcnRhbnQ7ICovXHJcbn1cclxuXHJcbi5mbGluaywgLnNsaW5rLCAudGxpbmssIC5mb2xpbmssIC5maWxpbmt7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwJSAhaW1wb3J0YW50O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLXRvcDogNyUgIWltcG9ydGFudDtcclxuICAgIHBhZGRpbmctYm90dG9tOiA3JSAhaW1wb3J0YW50O1xyXG4gICAgXHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbn0iXX0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](HomeComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-home',
                templateUrl: './home.component.html',
                styleUrls: ['./home.component.css']
            }]
    }], function () { return [{ type: _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }, { type: src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"] }]; }, null); })();


/***/ }),

/***/ "FYpf":
/*!*********************************************************************!*\
  !*** ./src/app/components/about/imageSlider/imageSlider6.module.ts ***!
  \*********************************************************************/
/*! exports provided: ImageSlider6Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider6Module", function() { return ImageSlider6Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider6/imageSlider6.component */ "RiQS");




class ImageSlider6Module {
}
ImageSlider6Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider6Module });
ImageSlider6Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider6Module_Factory(t) { return new (t || ImageSlider6Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider6Module, { declarations: [_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider6Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider6Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider6Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider6Component"]],
                declarations: [_components_imageSlider6_imageSlider6_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider6Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "G2Gn":
/*!*********************************************************!*\
  !*** ./src/app/components/contact/contact.component.ts ***!
  \*********************************************************/
/*! exports provided: ContactComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ContactComponent", function() { return ContactComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/email.service */ "cfV7");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./imageSlider/components/imageSlider7/imageSlider7.component */ "6XMO");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");

// import { MatDialog } from '@angular/material/dialog';








class ContactComponent {
    constructor(fb, router, emailservice) {
        this.fb = fb;
        this.router = router;
        this.emailservice = emailservice;
        this.slides = [
            { url: '/assets/images/Updated_Images/Asset 21212121.png', title: 'beach' },
        ];
        this.connectwithusForm = this.fb.group({
            name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            // phone: ['', Validators.required],
            subject: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required],
            message: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_1__["Validators"].required]
        });
    }
    ngOnInit() {
    }
    SendEmail() {
        var name = this.connectwithusForm.value.name;
        // var phone = this.connectwithusForm.value.phone
        var projecttype = this.connectwithusForm.value.subject;
        var emailid = this.connectwithusForm.value.email;
        var contact = this.connectwithusForm.value.phone;
        var message = this.connectwithusForm.value.message;
        this.emailservice.sendMail2(name, projecttype, emailid, contact, message).subscribe((result) => {
            // this.router.navigate(['/home'])
            location.reload();
        }, error => {
            console.log(error);
        });
    }
}
ContactComponent.ɵfac = function ContactComponent_Factory(t) { return new (t || ContactComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"])); };
ContactComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ContactComponent, selectors: [["app-contact"]], decls: 98, vars: 8, consts: [[1, "hide_in_mobile", "about-us", "pb-6"], [1, "slider", 3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "ourvision", "pb-6"], [1, "fsection", "row", "align-items-center", "justify-content-between"], [1, "col-lg-5", "mb-4"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 31313131.png", "alt", "", 1, "microprint_img"], [1, "col-lg-6", "pt-4"], [1, "about-content"], [1, "m-0", "what_we_do", "wwd", "heading_fo_mobile2", "pb-4", 2, "color", "rgb(27, 41, 71)", "font-family", "'maermaid' !important"], [1, "border-b", "mb-2", "pb-2", "microprint_discription", 2, "font-family", "'regular', sans-serif !important", "color", "rgb(106, 103, 103)"], [1, ""], ["src", "assets/images/Updated_Images/Screenshot_2024-06-04_115527-removebg-preview.png", "alt", "", 1, "contImg"], [1, "col-lg-2", "col-sm-12"], [1, "container-fluid", "contactForm"], [1, "d-flex", "justify-content-center", "align-items-center"], [1, "text-center", 2, "padding-left", "2%", "padding-right", "2%", "font-weight", "600", "font-size", "33px", "background-color", "rgb(198, 209, 156)"], [1, "h3", 2, "font-size", "60px", "font-weight", "600", "font-family", "'regular', sans-serif !important"], [3, "formGroup"], [1, "row"], [1, "col-md-6", "mb-3", "main_name"], ["type", "text", "id", "exampleInputEmail1", "name", "name", "placeholder", "Full Name", 1, "form-control", "name", 3, "formControl"], [1, "col-md-6", "mb-3", "main_email"], ["type", "email", "id", "exampleInputPassword1", "placeholder", "Email Address", "name", "email", 1, "form-control", "emailaddress", 3, "formControl"], [1, "col-md-6", "mb-3", "main_phone"], ["type", "tel", "id", "exampleInputEmail1", "placeholder", "Phone", "name", "phone", 1, "form-control", "phone", 3, "formControl"], [1, "col-md-6", "mb-3", "main_subject"], ["type", "text", "id", "exampleInputPassword1", "placeholder", "Subject", "name", "subject", 1, "form-control", "subject", 3, "formControl"], [1, "mb-3", "main_msg"], ["rows", "7", "id", "exampleInputPassword1", "placeholder", "Write a Message", "name", "message", 1, "form-control", "message", 3, "formControl"], [1, "d-flex", "justify-content-center", "align-items-center", "main_div_btn"], ["type", "submit", 1, "btn", "btn-primary", "text-center", "contact_button", 3, "click"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img_11222"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 31313131.png", "alt", "", 1, "center_section_mobile_about"], [1, "container-fluid", "pt-5", "pb-4", 2, "margin-top", "0%"], [1, "about-image-box", "mt-6"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-3", "col-sm-12", "mb-4"], [1, "border-b", "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'regular', sans-serif !important"], ["src", "assets/images/Updated_Images/Screenshot_2024-06-04_115527-removebg-preview.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/image 2 - 2SS - Home Page.png", "alt", "", "width", "300", 1, "hide_in_mobile", 2, "margin-top", "-550px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img"], [1, "text-center", 2, "padding-left", "2%", "padding-right", "2%", "font-weight", "600", "font-size", "23px", "background-color", "rgb(198, 209, 156)"], [1, "h3", 2, "font-size", "30px", "font-weight", "600", "font-family", "'regular', sans-serif !important"], ["type", "text", "id", "exampleInputEmail1", "placeholder", "Full Name", 1, "form-control", "name"], ["type", "email", "id", "exampleInputPassword1", "placeholder", "Email Address", 1, "form-control", "emailaddress"], ["type", "tel", "id", "exampleInputEmail1", "placeholder", "Phone", 1, "form-control", "phone"], ["type", "text", "id", "exampleInputPassword1", "placeholder", "Subject", 1, "form-control", "subject"], ["rows", "7", "id", "exampleInputPassword1", "placeholder", "Write a Message", 1, "form-control", "message"], ["type", "submit", 1, "btn", "btn-primary", "text-center", "contact_button"]], template: function ContactComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider7", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "img", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h2", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "GET IN TOUCH");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, " We'd love to hear from you! At MicroPrint, we're always ready to help bring your vision to life. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " Get in touch with us today and let\u2019s start creating something amazing together. You can reach us via phone, email, or by visiting our office. We're excited to collaborate and make your ideas a reality. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](20, "img", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](23, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "p", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, " CONNECT WITH US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "p", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, " WRITE A MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "form", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](34, "input", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](36, "input", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "input", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](41, "input", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](43, "textarea", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](45, "button", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ContactComponent_Template_button_click_45_listener() { return ctx.SendEmail(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "SEND MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](48, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](49, "section", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](51, "image-slider7", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](53, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](55, "img", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](57, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](58, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](61, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](62, "We'd love to hear from you! At MicroPrint, we're always ready to help bring your vision to life.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](63, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](64, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, " Get in touch with us today and let\u2019s start creating something amazing together. You can reach us via phone, email, or by visiting our office. We're excited to collaborate and make your ideas a reality. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](67, "img", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](68, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](69, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](71, "img", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](72, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](73, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](74, "p", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](75, " CONECT WITH US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](76, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](77, "p", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](78, " WRITE A MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](79, "form");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](80, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](81, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](82, "input", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](83, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](84, "input", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](85, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](86, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](87, "input", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](88, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](89, "input", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](90, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](91, "textarea", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](92, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "button", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](94, "SEND MESSAGE");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](96, "img", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](97, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.connectwithusForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["name"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["email"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["phone"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["subject"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formControl", ctx.connectwithusForm.controls["message"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_4__["HeaderComponent"], _imageSlider_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_5__["ImageSlider7Component"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵangular_packages_forms_forms_y"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgControlStatusGroup"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormGroupDirective"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["DefaultValueAccessor"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgControlStatus"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormControlDirective"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NgForm"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_6__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n\r\n\r\n#openModal[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    padding: 10px;\r\n    border: none;\r\n}\r\n\r\n.modal-container[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 3%;\r\n    left: 15%;\r\n    align-self: center;\r\n    width: 100%;\r\n    height: 100%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-containermobile[_ngcontent-%COMP%] {\r\n    display: none;\r\n    position: fixed;\r\n    top: 15%;\r\n    \r\n    \r\n    align-self: center;\r\n    width: 90%;\r\n    height: 75%;\r\n    background: rgba(0, 0, 0, 0.5);\r\n    z-index: 9999;\r\n}\r\n\r\n.modal-content[_ngcontent-%COMP%] {\r\n    background-color: #fff;\r\n    padding: 20px;\r\n    border-radius: 5px;\r\n    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);\r\n    max-width: 1000px;\r\n    width: 100%;\r\n    text-align: center;\r\n}\r\n\r\n.modal-close[_ngcontent-%COMP%] {\r\n    cursor: pointer;\r\n    position: absolute;\r\n    top: 10px;\r\n    right: 10px;\r\n    font-size: 18px;\r\n    color: #555;\r\n}\r\n\r\n.sliderDH[_ngcontent-%COMP%] {\r\n    height: 80px;\r\n    margin: auto;\r\n    position: relative;\r\n    width: 80%;\r\n    display: grid;\r\n    place-items: center;\r\n    overflow: hidden;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    \r\n    width: 1600px !important;\r\n    animation: scroll 40s linear infinite;\r\n}\r\n\r\n.slide-trackDH[_ngcontent-%COMP%]:hover {\r\n    animation-play-state: paused;\r\n}\r\n\r\n@keyframes scroll {\r\n    0% {\r\n        transform: translateX(0);\r\n    }\r\n\r\n    100% {\r\n        transform: translateX(calc(-250px * 9));\r\n    }\r\n}\r\n\r\n\r\n\r\n.slideDH[_ngcontent-%COMP%] {\r\n    height: 50px;\r\n    width: 150px;\r\n    display: flex;\r\n    align-items: center;\r\n    padding: 15px;\r\n    perspective: 100px;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    transition: transform 1s;\r\n}\r\n\r\n.imgDH[_ngcontent-%COMP%]:hover {\r\n    transform: translateZ(20px);\r\n}\r\n\r\n\r\n\r\n.esteemed_img_1[_ngcontent-%COMP%] {\r\n    margin-left: -50px;\r\n    padding-top: 50px;\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 600px;\r\n    margin-top: -45px;\r\n    margin-bottom: -50px !important;\r\n    \r\n}\r\n\r\n.home_carousel2[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 10vh !important;\r\n    margin: 0 auto\r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%] {\r\n        width: 100%;\r\n        height: 500px;\r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.carousel2[_ngcontent-%COMP%] {\r\n    height: 20vh;\r\n}\r\n\r\n.ouresteemerclient[_ngcontent-%COMP%] {\r\n    margin-top: -150px;\r\n}\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n.one[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.two[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n.three[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.four[_ngcontent-%COMP%] {\r\n    margin-bottom: 10px !important;\r\n}\r\n\r\n.five[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px !important;\r\n}\r\n\r\n@media (max-width:1800) {\r\n\r\n    .stay_update[_ngcontent-%COMP%] {\r\n        padding-top: 2.5%;\r\n    }\r\n\r\n    .center_section[_ngcontent-%COMP%] {\r\n        margin-top: 1.5%;\r\n        width: 100%;\r\n    }\r\n\r\n    .rotated-text[_ngcontent-%COMP%] {\r\n        transform: rotate(-90deg);\r\n        \r\n        \r\n        color: #333;\r\n        font-size: 50px;\r\n        \r\n        margin-top: -9% !important;\r\n        \r\n        margin-left: -350px;\r\n        font-weight: 800;\r\n        \r\n    }\r\n\r\n}\r\n\r\n.slider[_ngcontent-%COMP%] {\r\n    margin-top: -40px !important;\r\n}\r\n\r\n.home_first_image[_ngcontent-%COMP%] {\r\n    max-width: 100%;\r\n    display: table;\r\n    margin: 0px 0 0 0 !important;\r\n    \r\n    padding: 120px 0 80px 0 !important;\r\n    \r\n    \r\n    background: url(\"/assets/images/BACKGROUND - 1.jpg\");\r\n    background-repeat: no-repeat;\r\n    background-size: cover;\r\n}\r\n\r\n.first_image_between_section[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    height: 7%;\r\n    width: 100%;\r\n}\r\n\r\n.first_image_between_section_mobile[_ngcontent-%COMP%] {\r\n    height: 110px;\r\n    width: 100%;\r\n}\r\n\r\n.what_we_do_section_new[_ngcontent-%COMP%] {\r\n    \r\n    padding-top: 100px !important;\r\n    padding-bottom: 100px !important;\r\n}\r\n\r\n.what_we_do_new[_ngcontent-%COMP%] {\r\n    margin-left: 30px;\r\n}\r\n\r\n.asset_9[_ngcontent-%COMP%] {\r\n    height: auto;\r\n    width: auto;\r\n    margin-right: 30px;\r\n}\r\n\r\n.rotated-text[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 50px;\r\n    margin-top: -20%;\r\n    \r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.rotated-text_mobile[_ngcontent-%COMP%] {\r\n    transform: rotate(-90deg);\r\n    \r\n    \r\n    color: #333;\r\n    font-size: 40px;\r\n    margin-bottom: 20px;\r\n    margin-left: -350px;\r\n    font-weight: 800;\r\n    \r\n}\r\n\r\n.recent-articles-inner_mobile[_ngcontent-%COMP%] {\r\n    margin-left: 50px;\r\n}\r\n\r\n\r\n\r\n.stay_update[_ngcontent-%COMP%] {\r\n    padding-top: 2%;\r\n    \r\n}\r\n\r\n\r\n\r\n.after_top_service_img_mobile[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100px;\r\n}\r\n\r\n.after_top_service_img[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 20%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n\r\n\r\n.about-content[_ngcontent-%COMP%] {\r\n    width: 80% !important;\r\n    margin-left: 5%;\r\n    margin-right: -5%;\r\n    position: relative;\r\n    \r\n    margin-top: 20px;\r\n    \r\n}\r\n\r\n.about-content22[_ngcontent-%COMP%] {\r\n    width: 80% !important;\r\n    margin-left: 5%;\r\n    margin-right: -5%;\r\n    \r\n    border-radius: 5%;\r\n    \r\n    margin-top: 20px;\r\n    background-color: rgb(252, 111, 247);\r\n}\r\n\r\n.inside_poster[_ngcontent-%COMP%]{\r\n    padding: 5%;\r\n    border-radius: 10%;\r\n    width: 60%;\r\n    height: 10%;\r\n    background-color: rgb(252, 111, 247);\r\n}\r\n\r\n.point_1[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 15%;\r\n    left: -2%;\r\n    width: 20px;\r\n    height: auto;\r\n}\r\n\r\n.about-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;\r\n    \r\n}\r\n\r\n.contImg[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n}\r\n\r\n.contImg_mob[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n\r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%] {\r\n    width: 90% !important;\r\n    position: relative;\r\n    \r\n    margin-top: 20px;\r\n    \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%] {\r\n    \r\n    \r\n\r\n    font-size: 33px;\r\n    \r\n    position: relative;\r\n    width: 90%;\r\n    \r\n    \r\n}\r\n\r\n.wwddiscription[_ngcontent-%COMP%]::before {\r\n    content: url('/assets/images/Updated_Images/Asset 203.png');\r\n    \r\n    position: absolute;\r\n    \r\n    left: -50px;\r\n    \r\n    top: 0;\r\n    \r\n    transform: translateY(4px);\r\n    \r\n    \r\n}\r\n\r\n.point_2[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 15%;\r\n    left: -2%;\r\n    width: 20px;\r\n    height: auto;\r\n}\r\n\r\n.about-content2[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    margin-left: -6%;\r\n    \r\n}\r\n\r\n\r\n\r\n.microprint_img[_ngcontent-%COMP%] {\r\n    width: 80%;\r\n    padding-top: -2%;\r\n}\r\n\r\n\r\n\r\n.center_section_mobile[_ngcontent-%COMP%] {\r\n    margin-top: 49%;\r\n}\r\n\r\n.center_section_mobile_about[_ngcontent-%COMP%] {\r\n    margin-top: 10%;\r\n    padding-left: 5%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.center_section_mobile_about_2[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    padding-left: 5%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.center_section_mobile_img[_ngcontent-%COMP%] {\r\n    \r\n}\r\n\r\n.center_section_mobile_img_11222[_ngcontent-%COMP%]{\r\n    margin-top: 50%;\r\n}\r\n\r\n.top_service_img_index[_ngcontent-%COMP%] {\r\n    z-index: 1;\r\n}\r\n\r\n.full_cover_area[_ngcontent-%COMP%] {\r\n    \r\n    width: 100% !important;\r\n    display: flex;\r\n    \r\n    justify-content: space-between;\r\n    z-index: 0;\r\n    margin-top: -15%;\r\n    \r\n}\r\n\r\n.flink[_ngcontent-%COMP%], .slink[_ngcontent-%COMP%], .tlink[_ngcontent-%COMP%], .folink[_ngcontent-%COMP%], .filink[_ngcontent-%COMP%] {\r\n    padding-left: 10% !important;\r\n    padding-right: 10% !important;\r\n    padding-top: 7% !important;\r\n    padding-bottom: 7% !important;\r\n\r\n    color: white;\r\n}\r\n\r\n.ourvision[_ngcontent-%COMP%] {\r\n    padding-top: 5%;\r\n}\r\n\r\n.contactForm[_ngcontent-%COMP%] {\r\n    padding-top: 5%;\r\n    padding-left: 15%;\r\n    padding-right: 15%;\r\n    padding-bottom: 5%;\r\n}\r\n\r\n.name[_ngcontent-%COMP%], .emailaddress[_ngcontent-%COMP%], .phone[_ngcontent-%COMP%], .subject[_ngcontent-%COMP%] {\r\n    background-color: rgb(232, 232, 211);\r\n    height: 100% !important;\r\n    font-size: 33px;\r\n    padding-top: 3%;\r\n    padding-bottom: 3%;\r\n    border-radius: 5px;\r\n    \r\n    font-family: 'regular', sans-serif !important;\r\n}\r\n\r\n[_ngcontent-%COMP%]::placeholder {\r\n    \r\n    color: #aeaeae !important;\r\n    font-weight: 600;\r\n    opacity: 1;\r\n    \r\n}\r\n\r\n[_ngcontent-%COMP%]:-ms-input-placeholder {\r\n    \r\n    color: #007bff;\r\n}\r\n\r\n[_ngcontent-%COMP%]::-ms-input-placeholder {\r\n    \r\n    color: #007bff;\r\n}\r\n\r\n.message[_ngcontent-%COMP%] {\r\n    background-color: rgb(232, 232, 211);\r\n    height: 100% !important;\r\n    font-size: 33px;\r\n    padding-top: 1%;\r\n    padding-bottom: 1%;\r\n    border-radius: 5px;\r\n}\r\n\r\n.main_div_btn[_ngcontent-%COMP%] {\r\n    padding-top: 2%;\r\n}\r\n\r\n.main_subject[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.main_phone[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.main_msg[_ngcontent-%COMP%] {\r\n    padding-top: 1% !important;\r\n}\r\n\r\n.contact_button[_ngcontent-%COMP%] {\r\n    \r\n\r\n    \r\n    background: linear-gradient(90deg, rgba(168, 176, 86, 0.5) 0%, rgba(84, 120, 17, 0.5) 100%);\r\n\r\n    padding: 10px 85px 10px 85px;\r\n    color: rgb(50, 50, 50);\r\n    font-size: 33px;\r\n    font-weight: 600;\r\n    border: 0;\r\n}\r\n\r\n@media (max-width:700px) {\r\n\r\n    .name[_ngcontent-%COMP%], .emailaddress[_ngcontent-%COMP%], .phone[_ngcontent-%COMP%], .subject[_ngcontent-%COMP%] {\r\n        background-color: rgb(232, 232, 211);\r\n        height: 100% !important;\r\n        font-size: 23px;\r\n        padding-top: 3%;\r\n        padding-bottom: 3%;\r\n        border-radius: 5px;\r\n        \r\n        font-family: 'regular', sans-serif !important;\r\n    }\r\n\r\n\r\n    .message[_ngcontent-%COMP%] {\r\n        background-color: rgb(232, 232, 211);\r\n        height: 100% !important;\r\n        font-size: 23px;\r\n        padding-top: 1%;\r\n        padding-bottom: 1%;\r\n        border-radius: 5px;\r\n    }\r\n\r\n\r\n    .contact_button[_ngcontent-%COMP%] {\r\n        background: linear-gradient(90deg, rgba(168, 176, 86, 0.5) 0%, rgba(84, 120, 17, 0.5) 100%);\r\n        padding: 10px 45px 10px 45px;\r\n        color: rgb(50, 50, 50);\r\n        font-size: 23px;\r\n        font-weight: 600;\r\n        border: 0;\r\n    }\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jb250YWN0L2NvbnRhY3QuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FnQ0c7O0FBRUg7OERBQzhEOztBQUU5RDtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUlBOzs7O1dBSVc7O0FBRVg7SUFDSSxlQUFlO0lBQ2YsYUFBYTtJQUNiLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsZUFBZTtJQUNmLE9BQU87SUFDUCxTQUFTO0lBQ1Qsa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxZQUFZO0lBQ1osOEJBQThCO0lBQzlCLGFBQWE7QUFDakI7O0FBSUE7SUFDSSxhQUFhO0lBQ2IsZUFBZTtJQUNmLFFBQVE7SUFDUixjQUFjO0lBQ2QsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsV0FBVztJQUNYLDhCQUE4QjtJQUM5QixhQUFhO0FBQ2pCOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGFBQWE7SUFDYixrQkFBa0I7SUFDbEIsdUNBQXVDO0lBQ3ZDLGlCQUFpQjtJQUNqQixXQUFXO0lBQ1gsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGtCQUFrQjtJQUNsQixTQUFTO0lBQ1QsV0FBVztJQUNYLGVBQWU7SUFDZixXQUFXO0FBQ2Y7O0FBWUE7SUFDSSxZQUFZO0lBQ1osWUFBWTtJQUNaLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsYUFBYTtJQUNiLG1CQUFtQjtJQUNuQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsNkJBQTZCO0lBQzdCLHdCQUF3QjtJQUN4QixxQ0FBcUM7QUFDekM7O0FBRUE7SUFDSSw0QkFBNEI7QUFDaEM7O0FBRUE7SUFDSTtRQUNJLHdCQUF3QjtJQUM1Qjs7SUFFQTtRQUNJLHVDQUF1QztJQUMzQztBQUNKOztBQUVBOzs7V0FHVzs7QUFFWDtJQUNJLFlBQVk7SUFDWixZQUFZO0lBQ1osYUFBYTtJQUNiLG1CQUFtQjtJQUNuQixhQUFhO0lBQ2Isa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksV0FBVztJQUNYLHdCQUF3QjtBQUM1Qjs7QUFFQTtJQUNJLDJCQUEyQjtBQUMvQjs7QUFFQTs7Ozs7V0FLVzs7QUFHWDtJQUNJLGtCQUFrQjtJQUNsQixpQkFBaUI7QUFDckI7O0FBR0E7SUFDSSxXQUFXO0lBQ1gsYUFBYTtJQUNiLGlCQUFpQjtJQUNqQiwrQkFBK0I7SUFDL0IsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksV0FBVztJQUNYLHVCQUF1QjtJQUN2QjtBQUNKOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFFQTtJQUNJLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxrQkFBa0I7QUFDdEI7O0FBRUEsd0JBQXdCOztBQUN4Qix1QkFBdUI7O0FBQ3ZCLE1BQU07O0FBRU47SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSw4QkFBOEI7QUFDbEM7O0FBRUE7O0lBRUk7UUFDSSxpQkFBaUI7SUFDckI7O0lBRUE7UUFDSSxnQkFBZ0I7UUFDaEIsV0FBVztJQUNmOztJQUVBO1FBQ0kseUJBQXlCO1FBQ3pCLCtCQUErQjtRQUMvQixrRUFBa0U7UUFDbEUsV0FBVztRQUNYLGVBQWU7UUFDZixrQ0FBa0M7UUFDbEMsMEJBQTBCO1FBQzFCLG1DQUFtQztRQUNuQyxtQkFBbUI7UUFDbkIsZ0JBQWdCO1FBQ2hCLHFCQUFxQjtJQUN6Qjs7QUFFSjs7QUFFQTtJQUNJLDRCQUE0QjtBQUNoQzs7QUFFQTtJQUNJLGVBQWU7SUFDZixjQUFjO0lBQ2QsNEJBQTRCO0lBQzVCLGtCQUFrQjtJQUNsQixrQ0FBa0M7SUFDbEMsOEJBQThCO0lBQzlCLHFCQUFxQjtJQUNyQixvREFBb0Q7SUFDcEQsNEJBQTRCO0lBQzVCLHNCQUFzQjtBQUMxQjs7QUFFQTtJQUNJLGNBQWM7SUFDZCxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUVBO0lBQ0ksYUFBYTtJQUNiLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGlDQUFpQztJQUNqQyw2QkFBNkI7SUFDN0IsZ0NBQWdDO0FBQ3BDOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLFdBQVc7SUFDWCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsK0JBQStCO0lBQy9CLGtFQUFrRTtJQUNsRSxXQUFXO0lBQ1gsZUFBZTtJQUNmLGdCQUFnQjtJQUNoQix5QkFBeUI7SUFDekIsbUJBQW1CO0lBQ25CLGdCQUFnQjtJQUNoQixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsK0JBQStCO0lBQy9CLGtFQUFrRTtJQUNsRSxXQUFXO0lBQ1gsZUFBZTtJQUNmLG1CQUFtQjtJQUNuQixtQkFBbUI7SUFDbkIsZ0JBQWdCO0lBQ2hCLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLGlCQUFpQjtBQUNyQjs7QUFFQTs7V0FFVzs7QUFHWDtJQUNJLGVBQWU7SUFDZixvQ0FBb0M7QUFDeEM7O0FBR0E7O1dBRVc7O0FBRVg7SUFDSSxXQUFXO0lBQ1gsYUFBYTtBQUNqQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxXQUFXO0FBQ2Y7O0FBR0E7OztXQUdXOztBQUVYO0lBQ0kscUJBQXFCO0lBQ3JCLGVBQWU7SUFDZixpQkFBaUI7SUFDakIsa0JBQWtCO0lBQ2xCLDhDQUE4QztJQUM5QyxnQkFBZ0I7SUFDaEIsa0RBQWtEO0FBQ3REOztBQUVBO0lBQ0kscUJBQXFCO0lBQ3JCLGVBQWU7SUFDZixpQkFBaUI7SUFDakIsaUJBQWlCO0lBQ2pCLGlCQUFpQjtJQUNqQix3QkFBd0I7SUFDeEIsZ0JBQWdCO0lBQ2hCLG9DQUFvQztBQUN4Qzs7QUFFQTtJQUNJLFdBQVc7SUFDWCxrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLFdBQVc7SUFDWCxvQ0FBb0M7QUFDeEM7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLFNBQVM7SUFDVCxXQUFXO0lBQ1gsWUFBWTtBQUNoQjs7QUFFQTtJQUNJLGdCQUFnQjtJQUNoQixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxVQUFVOztBQUVkOztBQUVBO0lBQ0kscUJBQXFCO0lBQ3JCLGtCQUFrQjtJQUNsQiw4Q0FBOEM7SUFDOUMsZ0JBQWdCO0lBQ2hCLGtEQUFrRDtBQUN0RDs7QUFHQTtJQUNJLGlDQUFpQztJQUNqQzs7OzhCQUcwQjs7SUFFMUIsZUFBZTtJQUNmLHNCQUFzQjtJQUN0QixrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLHVCQUF1QjtJQUN2Qix1QkFBdUI7QUFDM0I7O0FBRUE7SUFDSSwyREFBMkQ7SUFDM0Qsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixrQ0FBa0M7SUFDbEMsV0FBVztJQUNYLDZDQUE2QztJQUM3QyxNQUFNO0lBQ04sd0NBQXdDO0lBQ3hDLDBCQUEwQjtJQUMxQixxQ0FBcUM7SUFDckMsbUZBQW1GO0FBQ3ZGOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUixTQUFTO0lBQ1QsV0FBVztJQUNYLFlBQVk7QUFDaEI7O0FBR0E7SUFDSSxnQkFBZ0I7SUFDaEIsa0RBQWtEO0FBQ3REOztBQUVBOzs7V0FHVzs7QUFFWDtJQUNJLFVBQVU7SUFDVixnQkFBZ0I7QUFDcEI7O0FBRUE7O1dBRVc7O0FBR1g7SUFDSSxlQUFlO0FBQ25COztBQUVBO0lBQ0ksZUFBZTtJQUNmLGdCQUFnQjtJQUNoQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsZ0JBQWdCO0lBQ2hCLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLGdDQUFnQztBQUNwQzs7QUFFQTtJQUNJLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxzQ0FBc0M7SUFDdEMsc0JBQXNCO0lBQ3RCLGFBQWE7SUFDYixvQ0FBb0M7SUFDcEMsOEJBQThCO0lBQzlCLFVBQVU7SUFDVixnQkFBZ0I7SUFDaEIsNEJBQTRCO0FBQ2hDOztBQUVBOzs7OztJQUtJLDRCQUE0QjtJQUM1Qiw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLDZCQUE2Qjs7SUFFN0IsWUFBWTtBQUNoQjs7QUFNQTtJQUNJLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxlQUFlO0lBQ2YsaUJBQWlCO0lBQ2pCLGtCQUFrQjtJQUNsQixrQkFBa0I7QUFDdEI7O0FBRUE7Ozs7SUFJSSxvQ0FBb0M7SUFDcEMsdUJBQXVCO0lBQ3ZCLGVBQWU7SUFDZixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixzQ0FBc0M7SUFDdEMsNkNBQTZDO0FBQ2pEOztBQUdBO0lBQ0kseUNBQXlDO0lBQ3pDLHlCQUF5QjtJQUN6QixnQkFBZ0I7SUFDaEIsVUFBVTtJQUNWLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSw0QkFBNEI7SUFDNUIsY0FBYztBQUNsQjs7QUFFQTtJQUNJLG1CQUFtQjtJQUNuQixjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksb0NBQW9DO0lBQ3BDLHVCQUF1QjtJQUN2QixlQUFlO0lBQ2YsZUFBZTtJQUNmLGtCQUFrQjtJQUNsQixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxlQUFlO0FBQ25COztBQUVBO0lBQ0ksMEJBQTBCO0FBQzlCOztBQUVBO0lBQ0ksMEJBQTBCO0FBQzlCOztBQUVBO0lBQ0ksMEJBQTBCO0FBQzlCOztBQUVBO0lBQ0kseUNBQXlDOztJQUV6QyxpR0FBaUc7SUFDakcsMkZBQTJGOztJQUUzRiw0QkFBNEI7SUFDNUIsc0JBQXNCO0lBQ3RCLGVBQWU7SUFDZixnQkFBZ0I7SUFDaEIsU0FBUztBQUNiOztBQUlBOztJQUVJOzs7O1FBSUksb0NBQW9DO1FBQ3BDLHVCQUF1QjtRQUN2QixlQUFlO1FBQ2YsZUFBZTtRQUNmLGtCQUFrQjtRQUNsQixrQkFBa0I7UUFDbEIsc0NBQXNDO1FBQ3RDLDZDQUE2QztJQUNqRDs7O0lBR0E7UUFDSSxvQ0FBb0M7UUFDcEMsdUJBQXVCO1FBQ3ZCLGVBQWU7UUFDZixlQUFlO1FBQ2Ysa0JBQWtCO1FBQ2xCLGtCQUFrQjtJQUN0Qjs7O0lBR0E7UUFDSSwyRkFBMkY7UUFDM0YsNEJBQTRCO1FBQzVCLHNCQUFzQjtRQUN0QixlQUFlO1FBQ2YsZ0JBQWdCO1FBQ2hCLFNBQVM7SUFDYjtBQUNKIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9jb250YWN0L2NvbnRhY3QuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIEBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XHJcbiAgICBzcmM6bG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1NZWRpdW0udHRmXCIpO1xyXG59XHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xyXG59XHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xyXG4gICAgc3JjOmxvY2FsKFwiYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGZcIik7XHJcbn1cclxuLnRvcF9zZXJ2aWNlX2ZvbnRtZWRpdW17XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcclxufVxyXG5oMiB7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDN7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDR7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDV7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDZ7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn1cclxuaDF7XHJcbiAgICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XHJcbn0gKi9cclxuXHJcbi8qIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0ICFpbXBvcnRhbnQ7XHJcbiAgICBzcmM6IHVybChhc3NldHMvZm9udHMvTW9udHNlcnJhdC1NZWRpdW0udHRmKSAhaW1wb3J0YW50OyAqL1xyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE0NUxJR0hULlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTc1Qk9MRC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZWRpdW1zJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTY1TUVESVVNLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNTVSRUdVTEFSLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ21lcm1haWQnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvTWVybWFpZDEwMDEudHRmXCIpO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfZm9udG1lZGl1bSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxufVxyXG5cclxuaDIge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmgzIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNCB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDUge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg2IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuXHJcblxyXG4vKiBAbWVkaWEgKG1heC13aWR0aDogOTkycHgpIHtcclxuICAgICAgICAgICAgLmZzZWN0aW9ue1xyXG4gICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogLTZ2dztcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gKi9cclxuXHJcbiNvcGVuTW9kYWwge1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxufVxyXG5cclxuLm1vZGFsLWNvbnRhaW5lciB7XHJcbiAgICBkaXNwbGF5OiBub25lO1xyXG4gICAgcG9zaXRpb246IGZpeGVkO1xyXG4gICAgdG9wOiAzJTtcclxuICAgIGxlZnQ6IDE1JTtcclxuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjUpO1xyXG4gICAgei1pbmRleDogOTk5OTtcclxufVxyXG5cclxuXHJcblxyXG4ubW9kYWwtY29udGFpbmVybW9iaWxlIHtcclxuICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB0b3A6IDE1JTtcclxuICAgIC8qIGxlZnQ6IDUlOyAqL1xyXG4gICAgLyogcmlnaHQ6IDE1JTsgKi9cclxuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBoZWlnaHQ6IDc1JTtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC41KTtcclxuICAgIHotaW5kZXg6IDk5OTk7XHJcbn1cclxuXHJcbi5tb2RhbC1jb250ZW50IHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgYm94LXNoYWRvdzogMCAwIDEwcHggcmdiYSgwLCAwLCAwLCAwLjMpO1xyXG4gICAgbWF4LXdpZHRoOiAxMDAwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG5cclxuLm1vZGFsLWNsb3NlIHtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMTBweDtcclxuICAgIHJpZ2h0OiAxMHB4O1xyXG4gICAgZm9udC1zaXplOiAxOHB4O1xyXG4gICAgY29sb3I6ICM1NTU7XHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG4uc2xpZGVyREgge1xyXG4gICAgaGVpZ2h0OiA4MHB4O1xyXG4gICAgbWFyZ2luOiBhdXRvO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgd2lkdGg6IDgwJTtcclxuICAgIGRpc3BsYXk6IGdyaWQ7XHJcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xyXG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG5cclxuLnNsaWRlLXRyYWNrREgge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIC8qIHdpZHRoOiBjYWxjKDI1MHB4ICogMTgpOyAqL1xyXG4gICAgd2lkdGg6IDE2MDBweCAhaW1wb3J0YW50O1xyXG4gICAgYW5pbWF0aW9uOiBzY3JvbGwgNDBzIGxpbmVhciBpbmZpbml0ZTtcclxufVxyXG5cclxuLnNsaWRlLXRyYWNrREg6aG92ZXIge1xyXG4gICAgYW5pbWF0aW9uLXBsYXktc3RhdGU6IHBhdXNlZDtcclxufVxyXG5cclxuQGtleWZyYW1lcyBzY3JvbGwge1xyXG4gICAgMCUge1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTtcclxuICAgIH1cclxuXHJcbiAgICAxMDAlIHtcclxuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoY2FsYygtMjUwcHggKiA5KSk7XHJcbiAgICB9XHJcbn1cclxuXHJcbi8qIEBrZXlmcmFtZXMgc2Nyb2xsIHtcclxuICAgICAgICAgICAgZnJvbSB7dHJhbnNmb3JtOiB0cmFuc2xhdGVYKDBweCk7fVxyXG4gICAgICAgICAgICB0byAgIHt0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwMCUpO31cclxuICAgICAgICB9ICovXHJcblxyXG4uc2xpZGVESCB7XHJcbiAgICBoZWlnaHQ6IDUwcHg7XHJcbiAgICB3aWR0aDogMTUwcHg7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIHBhZGRpbmc6IDE1cHg7XHJcbiAgICBwZXJzcGVjdGl2ZTogMTAwcHg7XHJcbn1cclxuXHJcbi5pbWdESCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxcztcclxufVxyXG5cclxuLmltZ0RIOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWigyMHB4KTtcclxufVxyXG5cclxuLyogLmZzZWN0aW9ueyBcclxuICAgICAgICAgICAgbWFyZ2luLXRvcDogLTF2aDsgXHJcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgICAgIHZlcnRpY2FsLWFsaWduOiBhdXRvO1xyXG4gICAgICAgICAgICBoZWlnaHQ6IDEwMHZoO1xyXG4gICAgICAgIH0gKi9cclxuXHJcblxyXG4uZXN0ZWVtZWRfaW1nXzEge1xyXG4gICAgbWFyZ2luLWxlZnQ6IC01MHB4O1xyXG4gICAgcGFkZGluZy10b3A6IDUwcHg7XHJcbn1cclxuXHJcblxyXG4uaG9tZV9jYXJvdXNlbCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogNjAwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgIG1hcmdpbi1ib3R0b206IC01MHB4ICFpbXBvcnRhbnQ7XHJcbiAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG59XHJcblxyXG4uaG9tZV9jYXJvdXNlbDIge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwdmggIWltcG9ydGFudDtcclxuICAgIG1hcmdpbjogMCBhdXRvXHJcbn1cclxuXHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDo3MDBweCkge1xyXG4gICAgLmhvbWVfY2Fyb3VzZWwge1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICAgIGhlaWdodDogNTAwcHg7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogLTQ1cHg7XHJcbiAgICAgICAgLyogbWFyZ2luOiAwIGF1dG8gKi9cclxuICAgIH1cclxufVxyXG5cclxuLmNhcm91c2VsMiB7XHJcbiAgICBoZWlnaHQ6IDIwdmg7XHJcbn1cclxuXHJcbi5vdXJlc3RlZW1lcmNsaWVudCB7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTUwcHg7XHJcbn1cclxuXHJcbi8qIC5tb2JpbGVfd2hhdF93ZV9kb3sgKi9cclxuLyogbWFyZ2luLXRvcDogMTYwcHg7ICovXHJcbi8qIH0gKi9cclxuXHJcbi5vbmUge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4udHdvIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLnRocmVlIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDEwcHggIWltcG9ydGFudDtcclxufVxyXG5cclxuLmZvdXIge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4uZml2ZSB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOjE4MDApIHtcclxuXHJcbiAgICAuc3RheV91cGRhdGUge1xyXG4gICAgICAgIHBhZGRpbmctdG9wOiAyLjUlO1xyXG4gICAgfVxyXG5cclxuICAgIC5jZW50ZXJfc2VjdGlvbiB7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogMS41JTtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgIH1cclxuXHJcbiAgICAucm90YXRlZC10ZXh0IHtcclxuICAgICAgICB0cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xyXG4gICAgICAgIC8qIFJvdGF0ZSB0ZXh0IGJ5IC00NSBkZWdyZWVzICovXHJcbiAgICAgICAgLyogT3B0aW9uYWw6IEFkanVzdCBvdGhlciBwcm9wZXJ0aWVzIGxpa2UgY29sb3IsIGZvbnQtc2l6ZSwgZXRjLiAqL1xyXG4gICAgICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogNTBweDtcclxuICAgICAgICAvKiBwYWRkaW5nLXRvcDogLTU1JSAhaW1wb3J0YW50OyAqL1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC05JSAhaW1wb3J0YW50O1xyXG4gICAgICAgIC8qIG1hcmdpbi1ib3R0b206IDMwJSAhaW1wb3J0YW50OyAqL1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgICAgICAvKiBmb250LXNpemU6IDIwcHg7ICovXHJcbiAgICB9XHJcblxyXG59XHJcblxyXG4uc2xpZGVyIHtcclxuICAgIG1hcmdpbi10b3A6IC00MHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5ob21lX2ZpcnN0X2ltYWdlIHtcclxuICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgIGRpc3BsYXk6IHRhYmxlO1xyXG4gICAgbWFyZ2luOiAwcHggMCAwIDAgIWltcG9ydGFudDtcclxuICAgIC8qIG1hcmdpbjogYXV0bzsgKi9cclxuICAgIHBhZGRpbmc6IDEyMHB4IDAgODBweCAwICFpbXBvcnRhbnQ7XHJcbiAgICAvKiBoZWlnaHQ6IDY1MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICAvKiBtYXgtd2lkdGg6IG5vbmU7ICovXHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIvYXNzZXRzL2ltYWdlcy9CQUNLR1JPVU5EIC0gMS5qcGdcIik7XHJcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxufVxyXG5cclxuLmZpcnN0X2ltYWdlX2JldHdlZW5fc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tdG9wOiAzJTtcclxuICAgIGhlaWdodDogNyU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmZpcnN0X2ltYWdlX2JldHdlZW5fc2VjdGlvbl9tb2JpbGUge1xyXG4gICAgaGVpZ2h0OiAxMTBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4ud2hhdF93ZV9kb19zZWN0aW9uX25ldyB7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiA2MHB4ICFpbXBvcnRhbnQ7ICovXHJcbiAgICBwYWRkaW5nLXRvcDogMTAwcHggIWltcG9ydGFudDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxMDBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4ud2hhdF93ZV9kb19uZXcge1xyXG4gICAgbWFyZ2luLWxlZnQ6IDMwcHg7XHJcbn1cclxuXHJcbi5hc3NldF85IHtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIHdpZHRoOiBhdXRvO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAzMHB4O1xyXG59XHJcblxyXG4ucm90YXRlZC10ZXh0IHtcclxuICAgIHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7XHJcbiAgICAvKiBSb3RhdGUgdGV4dCBieSAtNDUgZGVncmVlcyAqL1xyXG4gICAgLyogT3B0aW9uYWw6IEFkanVzdCBvdGhlciBwcm9wZXJ0aWVzIGxpa2UgY29sb3IsIGZvbnQtc2l6ZSwgZXRjLiAqL1xyXG4gICAgY29sb3I6ICMzMzM7XHJcbiAgICBmb250LXNpemU6IDUwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAtMjAlO1xyXG4gICAgLyogbWFyZ2luLWJvdHRvbTogMjBweDsgKi9cclxuICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgLyogZm9udC1zaXplOiAyMHB4OyAqL1xyXG59XHJcblxyXG4ucm90YXRlZC10ZXh0X21vYmlsZSB7XHJcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xyXG4gICAgLyogUm90YXRlIHRleHQgYnkgLTQ1IGRlZ3JlZXMgKi9cclxuICAgIC8qIE9wdGlvbmFsOiBBZGp1c3Qgb3RoZXIgcHJvcGVydGllcyBsaWtlIGNvbG9yLCBmb250LXNpemUsIGV0Yy4gKi9cclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgZm9udC1zaXplOiA0MHB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICAgIG1hcmdpbi1sZWZ0OiAtMzUwcHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgLyogZm9udC1zaXplOiAyMHB4OyAqL1xyXG59XHJcblxyXG4ucmVjZW50LWFydGljbGVzLWlubmVyX21vYmlsZSB7XHJcbiAgICBtYXJnaW4tbGVmdDogNTBweDtcclxufVxyXG5cclxuLyogLmFzc2V0XzE2e1xyXG4gICAgICAgICAgICBtYXJnaW4tbGVmdDogLTIwJSAhaW1wb3J0YW50O1xyXG4gICAgICAgIH0gKi9cclxuXHJcblxyXG4uc3RheV91cGRhdGUge1xyXG4gICAgcGFkZGluZy10b3A6IDIlO1xyXG4gICAgLyogcGFkZGluZy1ib3R0b206IDE1JSAhaW1wb3J0YW50OyAqL1xyXG59XHJcblxyXG5cclxuLyogLnN0YXlfdXBkYXRlX25ld3tcclxuICAgICAgICAgICAgbWFyZ2luLXRvcDogNTBweCAhaW1wb3J0YW50O1xyXG4gICAgICAgIH0gKi9cclxuXHJcbi5hZnRlcl90b3Bfc2VydmljZV9pbWdfbW9iaWxlIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDBweDtcclxufVxyXG5cclxuLmFmdGVyX3RvcF9zZXJ2aWNlX2ltZyB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMjAlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb24ge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcblxyXG4vKiAucG9pbnRfMSB7XHJcbiAgICAgICAgICAgIG1hcmdpbi1yaWdodDogMiU7XHJcbiAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiAtMiUgIWltcG9ydGFudDtcclxuICAgICAgICB9ICovXHJcblxyXG4uYWJvdXQtY29udGVudCB7XHJcbiAgICB3aWR0aDogODAlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXJnaW4tbGVmdDogNSU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IC01JTtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIC8qIENvbnRhaW5lciByZWxhdGl2ZSB0byBpdHMgbm9ybWFsIHBvc2l0aW9uICovXHJcbiAgICBtYXJnaW4tdG9wOiAyMHB4O1xyXG4gICAgLyogTWFyZ2luIHRvIGdpdmUgc29tZSBzcGFjZSBhYm92ZSB0aGUgY29udGFpbmVyICovXHJcbn1cclxuXHJcbi5hYm91dC1jb250ZW50MjIge1xyXG4gICAgd2lkdGg6IDgwJSAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDUlO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAtNSU7XHJcbiAgICAvKiBwYWRkaW5nOiAzJTsgKi9cclxuICAgIGJvcmRlci1yYWRpdXM6IDUlO1xyXG4gICAgLyogcG9zaXRpb246IHJlbGF0aXZlOyAqL1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYigyNTIsIDExMSwgMjQ3KTtcclxufVxyXG5cclxuLmluc2lkZV9wb3N0ZXJ7XHJcbiAgICBwYWRkaW5nOiA1JTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwJTtcclxuICAgIHdpZHRoOiA2MCU7XHJcbiAgICBoZWlnaHQ6IDEwJTtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYigyNTIsIDExMSwgMjQ3KTtcclxufVxyXG5cclxuLnBvaW50XzEge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxNSU7XHJcbiAgICBsZWZ0OiAtMiU7XHJcbiAgICB3aWR0aDogMjBweDtcclxuICAgIGhlaWdodDogYXV0bztcclxufVxyXG5cclxuLmFib3V0LWNvbnRlbnQgcCB7XHJcbiAgICBtYXJnaW4tbGVmdDogLTYlO1xyXG4gICAgLyogSW5kZW50IHRoZSBwYXJhZ3JhcGggdG8gYWNjb21tb2RhdGUgdGhlIGltYWdlICovXHJcbn1cclxuXHJcbi5jb250SW1ne1xyXG4gICAgd2lkdGg6IDcwJTtcclxufVxyXG5cclxuLmNvbnRJbWdfbW9ie1xyXG4gICAgd2lkdGg6IDkwJTtcclxuXHJcbn1cclxuXHJcbi5hYm91dC1jb250ZW50MiB7XHJcbiAgICB3aWR0aDogOTAlICFpbXBvcnRhbnQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICAvKiBDb250YWluZXIgcmVsYXRpdmUgdG8gaXRzIG5vcm1hbCBwb3NpdGlvbiAqL1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIC8qIE1hcmdpbiB0byBnaXZlIHNvbWUgc3BhY2UgYWJvdmUgdGhlIGNvbnRhaW5lciAqL1xyXG59XHJcblxyXG5cclxuLnd3ZGRpc2NyaXB0aW9uIHtcclxuICAgIC8qIG1hcmdpbi10b3A6IDQwcHggIWltcG9ydGFudDsgKi9cclxuICAgIC8qIHdpZHRoOiAxMzAlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgICAgIGhlaWdodDogNTBweDtcclxuICAgICAgICAgICAgcGFkZGluZy1ib3R0b206IDUlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMjBweDsgKi9cclxuXHJcbiAgICBmb250LXNpemU6IDMzcHg7XHJcbiAgICAvKiBtYXJnaW4tbGVmdDogMTAlOyAqL1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgd2lkdGg6IDkwJTtcclxuICAgIC8qIHBhZGRpbmctdG9wOiAyMHB4OyAqL1xyXG4gICAgLyogcGFkZGluZy1sZWZ0OiAxMiU7ICovXHJcbn1cclxuXHJcbi53d2RkaXNjcmlwdGlvbjo6YmVmb3JlIHtcclxuICAgIGNvbnRlbnQ6IHVybCgnL2Fzc2V0cy9pbWFnZXMvVXBkYXRlZF9JbWFnZXMvQXNzZXQgMjAzLnBuZycpO1xyXG4gICAgLyogQWRkIHRoZSBpbWFnZSAqL1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgLyogUG9zaXRpb24gdGhlIGltYWdlIGFic29sdXRlbHkgKi9cclxuICAgIGxlZnQ6IC01MHB4O1xyXG4gICAgLyogQWRqdXN0IHRoZSBob3Jpem9udGFsIHBvc2l0aW9uIGFzIG5lZWRlZCAqL1xyXG4gICAgdG9wOiAwO1xyXG4gICAgLyogQWxpZ24gd2l0aCB0aGUgdG9wIG9mIHRoZSBwYXJhZ3JhcGggKi9cclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSg0cHgpO1xyXG4gICAgLyogRmluZS10dW5lIHRoZSB2ZXJ0aWNhbCBhbGlnbm1lbnQgKi9cclxuICAgIC8qIEFkanVzdCB0cmFuc2Zvcm0gdHJhbnNsYXRlWSB2YWx1ZSB0byBhbGlnbiBpbWFnZSBwZXJmZWN0bHkgd2l0aCB0aGUgZmlyc3QgbGluZSAqL1xyXG59XHJcblxyXG4ucG9pbnRfMiB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDE1JTtcclxuICAgIGxlZnQ6IC0yJTtcclxuICAgIHdpZHRoOiAyMHB4O1xyXG4gICAgaGVpZ2h0OiBhdXRvO1xyXG59XHJcblxyXG5cclxuLmFib3V0LWNvbnRlbnQyIHAge1xyXG4gICAgbWFyZ2luLWxlZnQ6IC02JTtcclxuICAgIC8qIEluZGVudCB0aGUgcGFyYWdyYXBoIHRvIGFjY29tbW9kYXRlIHRoZSBpbWFnZSAqL1xyXG59XHJcblxyXG4vKiAucG9pbnRfMiB7XHJcbiAgICAgICAgICAgIG1hcmdpbi1yaWdodDogMSU7XHJcbiAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiAtNC4yJTtcclxuICAgICAgICB9ICovXHJcblxyXG4ubWljcm9wcmludF9pbWcge1xyXG4gICAgd2lkdGg6IDgwJTtcclxuICAgIHBhZGRpbmctdG9wOiAtMiU7XHJcbn1cclxuXHJcbi8qIC5hYm91dC1jb250ZW50IHtcclxuICAgICAgICAgICAgd2lkdGg6IDgwJSAhaW1wb3J0YW50O1xyXG4gICAgICAgIH0gKi9cclxuXHJcblxyXG4uY2VudGVyX3NlY3Rpb25fbW9iaWxlIHtcclxuICAgIG1hcmdpbi10b3A6IDQ5JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZV9hYm91dCB7XHJcbiAgICBtYXJnaW4tdG9wOiAxMCU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDUlO1xyXG4gICAgcGFkZGluZy1yaWdodDogNSU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGVfYWJvdXRfMiB7XHJcbiAgICBtYXJnaW4tdG9wOiAzJTtcclxuICAgIHBhZGRpbmctbGVmdDogNSU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uX21vYmlsZV9pbWcge1xyXG4gICAgLyogbWFyZ2luLXRvcDogLTIlICFpbXBvcnRhbnQ7ICovXHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGVfaW1nXzExMjIye1xyXG4gICAgbWFyZ2luLXRvcDogNTAlO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfaW1nX2luZGV4IHtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5mdWxsX2NvdmVyX2FyZWEge1xyXG4gICAgLyogYmFja2dyb3VuZC1jb2xvcjogcmVkICFpbXBvcnRhbnQ7ICovXHJcbiAgICB3aWR0aDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIC8qIGZsZXgtZGlyZWN0aW9uOiByb3cgIWltcG9ydGFudDsgKi9cclxuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTUlO1xyXG4gICAgLyogaGVpZ2h0OiA4MCUgIWltcG9ydGFudDsgKi9cclxufVxyXG5cclxuLmZsaW5rLFxyXG4uc2xpbmssXHJcbi50bGluayxcclxuLmZvbGluayxcclxuLmZpbGluayB7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwJSAhaW1wb3J0YW50O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLXRvcDogNyUgIWltcG9ydGFudDtcclxuICAgIHBhZGRpbmctYm90dG9tOiA3JSAhaW1wb3J0YW50O1xyXG5cclxuICAgIGNvbG9yOiB3aGl0ZTtcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5vdXJ2aXNpb24ge1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG59XHJcblxyXG4uY29udGFjdEZvcm0ge1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNSU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNSU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogNSU7XHJcbn1cclxuXHJcbi5uYW1lLFxyXG4uZW1haWxhZGRyZXNzLFxyXG4ucGhvbmUsXHJcbi5zdWJqZWN0IHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYigyMzIsIDIzMiwgMjExKTtcclxuICAgIGhlaWdodDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgZm9udC1zaXplOiAzM3B4O1xyXG4gICAgcGFkZGluZy10b3A6IDMlO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDMlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgLyogY29sb3I6IHJnYigyMjIsIDAsIDApICFpbXBvcnRhbnQ7ICovXHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInLCBzYW5zLXNlcmlmICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG46OnBsYWNlaG9sZGVyIHtcclxuICAgIC8qIENocm9tZSwgRmlyZWZveCwgT3BlcmEsIFNhZmFyaSAxMC4xKyAqL1xyXG4gICAgY29sb3I6ICNhZWFlYWUgIWltcG9ydGFudDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgLyogRmlyZWZveCAqL1xyXG59XHJcblxyXG46LW1zLWlucHV0LXBsYWNlaG9sZGVyIHtcclxuICAgIC8qIEludGVybmV0IEV4cGxvcmVyIDEwLTExICovXHJcbiAgICBjb2xvcjogIzAwN2JmZjtcclxufVxyXG5cclxuOjotbXMtaW5wdXQtcGxhY2Vob2xkZXIge1xyXG4gICAgLyogTWljcm9zb2Z0IEVkZ2UgKi9cclxuICAgIGNvbG9yOiAjMDA3YmZmO1xyXG59XHJcblxyXG4ubWVzc2FnZSB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjMyLCAyMzIsIDIxMSk7XHJcbiAgICBoZWlnaHQ6IDEwMCUgIWltcG9ydGFudDtcclxuICAgIGZvbnQtc2l6ZTogMzNweDtcclxuICAgIHBhZGRpbmctdG9wOiAxJTtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxJTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5cclxuLm1haW5fZGl2X2J0biB7XHJcbiAgICBwYWRkaW5nLXRvcDogMiU7XHJcbn1cclxuXHJcbi5tYWluX3N1YmplY3Qge1xyXG4gICAgcGFkZGluZy10b3A6IDElICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5tYWluX3Bob25lIHtcclxuICAgIHBhZGRpbmctdG9wOiAxJSAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4ubWFpbl9tc2cge1xyXG4gICAgcGFkZGluZy10b3A6IDElICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5jb250YWN0X2J1dHRvbiB7XHJcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMTk0LCAxNzgsIDgxKTsgKi9cclxuXHJcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiAtMTBweCAwIDIwcHggcmdiYSgyMDQsIDI1NCwgODYsIDAuNSksIDEwcHggMCAyMHB4IHJnYmEoMTA4LCAxNTUsIDIxLCAwLjUpOyAqL1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCByZ2JhKDE2OCwgMTc2LCA4NiwgMC41KSAwJSwgcmdiYSg4NCwgMTIwLCAxNywgMC41KSAxMDAlKTtcclxuXHJcbiAgICBwYWRkaW5nOiAxMHB4IDg1cHggMTBweCA4NXB4O1xyXG4gICAgY29sb3I6IHJnYig1MCwgNTAsIDUwKTtcclxuICAgIGZvbnQtc2l6ZTogMzNweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBib3JkZXI6IDA7XHJcbn1cclxuXHJcblxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcclxuXHJcbiAgICAubmFtZSxcclxuICAgIC5lbWFpbGFkZHJlc3MsXHJcbiAgICAucGhvbmUsXHJcbiAgICAuc3ViamVjdCB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDIzMiwgMjMyLCAyMTEpO1xyXG4gICAgICAgIGhlaWdodDogMTAwJSAhaW1wb3J0YW50O1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjNweDtcclxuICAgICAgICBwYWRkaW5nLXRvcDogMyU7XHJcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDMlO1xyXG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgICAgICAvKiBjb2xvcjogcmdiKDIyMiwgMCwgMCkgIWltcG9ydGFudDsgKi9cclxuICAgICAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInLCBzYW5zLXNlcmlmICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcblxyXG5cclxuICAgIC5tZXNzYWdlIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjMyLCAyMzIsIDIxMSk7XHJcbiAgICAgICAgaGVpZ2h0OiAxMDAlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgZm9udC1zaXplOiAyM3B4O1xyXG4gICAgICAgIHBhZGRpbmctdG9wOiAxJTtcclxuICAgICAgICBwYWRkaW5nLWJvdHRvbTogMSU7XHJcbiAgICAgICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgfVxyXG5cclxuXHJcbiAgICAuY29udGFjdF9idXR0b24ge1xyXG4gICAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgcmdiYSgxNjgsIDE3NiwgODYsIDAuNSkgMCUsIHJnYmEoODQsIDEyMCwgMTcsIDAuNSkgMTAwJSk7XHJcbiAgICAgICAgcGFkZGluZzogMTBweCA0NXB4IDEwcHggNDVweDtcclxuICAgICAgICBjb2xvcjogcmdiKDUwLCA1MCwgNTApO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjNweDtcclxuICAgICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICAgIGJvcmRlcjogMDtcclxuICAgIH1cclxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ContactComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-contact',
                templateUrl: './contact.component.html',
                styleUrls: ['./contact.component.css']
            }]
    }], function () { return [{ type: _angular_forms__WEBPACK_IMPORTED_MODULE_1__["FormBuilder"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }, { type: src_app_services_email_service__WEBPACK_IMPORTED_MODULE_3__["EmailService"] }]; }, null); })();


/***/ }),

/***/ "IlQg":
/*!*****************************************************************!*\
  !*** ./src/app/components/print-media/print-media.component.ts ***!
  \*****************************************************************/
/*! exports provided: PrintMediaComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PrintMediaComponent", function() { return PrintMediaComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./imageSlider/components/imageSlider5/imageSlider5.component */ "crNr");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");





class PrintMediaComponent {
    constructor() {
        this.slides = [
            { url: '/assets/images/Updated_Images/Asset 31.png', title: 'beach' },
        ];
    }
    ngOnInit() {
    }
}
PrintMediaComponent.ɵfac = function PrintMediaComponent_Factory(t) { return new (t || PrintMediaComponent)(); };
PrintMediaComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: PrintMediaComponent, selectors: [["app-print-media"]], decls: 394, vars: 2, consts: [[1, "about-us", "pb-6", "hide_in_mobile"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "mt-8", "signage_design_service_one"], [1, "about-image-box", "pt-8"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-7"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 111.png", "alt", "", 1, "digital_marketing_1_img"], [1, "col-lg-5", "mb-4", "mt-3"], [1, "m-0", 2, "font-size", "60px", "color", "black", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "position-relative"], [1, "about-content"], [1, "mb-2", "pb-2", "sig_wayfin_descr", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "", 2, "font-size", "30px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 212.png", "alt", "", 1, "digital_marketing_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", "id", "wide_format_printing", 1, "center_section"], ["id", "wide_format_printing", 1, "container-fluid", "social_mdia_mrkting_background_wide_format"], [1, "row", "wide_format_printing2"], [1, "col-md-1"], ["loading", "lazy", "src", "assets/images/image 6 - 6SSC - Home Page.png", "alt", "", 1, "wide_format_iimmgg_1"], [1, "col-md-5", "mb-4", "chnl_descr"], [2, "margin-top", "10%", "font-size", "60px", "color", "black", "font-family", "mermaid"], [1, "mt-3", "widedesc", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "d-flex", "wideuls"], [1, ""], [1, "col-md-6", "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 414.png", "alt", "", 1, "wide_format_printing_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 515.png", "alt", "", 1, "wide_format_printing_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", "id", "signsID", 1, "center_section"], [1, "container-fluid"], [1, "row", "signs"], [1, "col-md-7", "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 140401.png", "alt", "", 1, "signs_2_img"], [1, "col-md-5", "signs_descr"], [1, "mt-3", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", "id", "printMediaID", 1, "center_section_1"], [1, "print_media_background"], [1, "row", "print_media_main"], [1, "col-md-5", "print_media"], [1, "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 2221.png", "alt", "", 1, "seo_management_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_2"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_2_mobile"], [1, "", 2, "margin-top", "0% !important"], [1, "container", "mt-4"], [1, "about-image-box"], [1, "col-lg-7", "col-sm-12", "mb-4", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_14.png", "alt", ""], [1, "col-lg-4", "col-sm-12", "mt-3"], [1, "m-0", 2, "font-size", "30px", "color", "black", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "box-shadow", "position-relative"], [1, "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], [1, "mobilediscription", 2, "font-size", "20px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 111.png", "alt", "", 1, ""], [1, "col-lg-1"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_img_mobile"], [1, "row"], [1, "col-md-6", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_15.png", "alt", ""], [1, "col-md-3", "mobie_marketing_strategy"], [1, "", 2, "margin-top", "50px", "font-size", "30px", "color", "black", "font-family", "mermaid"], [1, "mt-3", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 515.png", "alt", "", 1, ""], [1, "col-md-3", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_16.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_18.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 140401.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/demo_17.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_19.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 141.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_20.png", "alt", ""]], template: function PrintMediaComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider5", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "img", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "PRINT SOLUTIONS ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "We at Microprint provide exceptional printing solutions that follow the latest trends, industry updates & creative alternative solutions for your business needs. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " Be it bulk printing or a custom request, our products add value & quality to your business while maintaining competitive pricing. Our printing solutions expand to - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "\u2022 Wide Format Printing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](25, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "\u2022 Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](29, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "\u2022 Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](33, "img", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](35, "img", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "img", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43, "WIDE FORMAT PRINTING ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "p", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, "We offer wide-format printing solutions, utilizing the latest technology that produces brilliant colors and amazing image quality with scratch, smudge and water resistance. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](46, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](47, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](48, " Our wide-format printing solution provides substrates such as ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](49, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](51, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, "\u2022 Floor Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](54, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](55, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](57, "\u2022 Banners & Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](58, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](61, "\u2022 Pull Up Banners");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](62, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](63, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](64, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, "\u2022 Magnet Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](66, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](67, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](68, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](69, "\u2022 Window Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](71, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](72, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](73, "\u2022 Canvas");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](74, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](76, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](77, "\u2022 Car & Wall decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](78, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](79, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](80, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](81, "\u2022 Frosted Films");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](82, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](83, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](84, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](85, "\u2022 Wall Vinyls");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](86, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](87, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](88, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](89, "\u2022 Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](90, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](91, "img", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](92, "img", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](94, "img", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](96, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](97, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](98, "img", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](99, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](100, "h1", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](101, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](102, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](103, "p", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](104, "Most of the business prefer printed signs are attractive and one of the most effective ways to improve brand presence. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](105, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](106, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](107, " Printed signs have a huge customizable option with respect to size, shape, style or graphic, and signs with printed, painted, or embossed faces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](108, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](109, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](110, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](111, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](112, "\u2022 Coroplast Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](113, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](114, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](115, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](116, "\u2022 Aluminum Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](117, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](118, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](119, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](120, "\u2022 Posters & Styrene Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](121, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](122, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](123, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](124, "\u2022 Foam Board Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](125, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](126, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](127, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](128, "\u2022 Framed Banners & Standees");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](129, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](130, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](131, "div", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](132, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](133, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](134, "h1", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](135, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](136, "PRINT MEDIA ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](137, "p", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](138, "When it comes to business communications services, we can do it all. With a complete range of products and services at your disposal, we can help you get your message out to your customers, employees and vendors a like. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](139, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](141, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](142, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](143, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](144, "\u2022 Business Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](145, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](146, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](147, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](148, "\u2022 Letter Heads");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](149, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](150, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](151, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](152, "\u2022 Envelopes");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](153, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](154, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](156, "\u2022 Post Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](157, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](158, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](160, "\u2022 Presentation folders");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](161, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](162, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](163, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](164, "\u2022 Flyers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](165, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](166, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](167, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](168, "\u2022 Brochures");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](169, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](170, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](171, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](172, "\u2022 Bookmarks");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](173, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](174, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](175, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](176, "\u2022 Booklets");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](177, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](178, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](179, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](180, "\u2022 Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](181, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](182, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](183, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](184, "\u2022 Door Hangers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](185, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](186, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](187, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](188, "\u2022 Tent Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](189, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](190, "img", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](191, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](192, "img", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](193, "section", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](194, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](195, "image-slider5", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](196, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](197, "img", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](198, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](199, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](200, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](201, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](202, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](203, "div", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](204, "img", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](205, "div", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](206, "p", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](207, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](208, "PRINT SOLUTIONS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](209, "div", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](210, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](211, "p", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](212, "We at Microprint provide exceptional printing solutions that follow the latest trends, industry updates & creative alternative solutions for your business needs. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](213, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](214, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](215, " Be it bulk printing or a custom request, our products add value & quality to your business while maintaining competitive pricing. Our printing solutions expand to - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](216, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](217, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](218, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](219, "\u2022 Wide Format Printing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](220, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](221, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](222, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](223, "\u2022 Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](224, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](225, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](226, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](227, "\u2022 Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](228, "img", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](229, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](230, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](231, "img", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](232, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](233, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](234, "div", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](235, "img", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](236, "div", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](237, "p", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](238, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](239, "WIDE FORMAT PRINTING");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](240, "p", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](241, "We offer wide-format printing solutions, utilizing the latest technology that produces brilliant colors and amazing image quality with scratch, smudge and water resistance. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](242, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](243, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](244, " Our wide-format printing solution provides substrates such as ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](245, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](246, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](247, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](248, "\u2022 Floor Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](249, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](250, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](251, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](252, "\u2022 Banners & Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](253, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](254, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](255, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](256, "\u2022 Pull Up Banners");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](257, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](258, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](259, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](260, "\u2022 Magnet Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](261, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](262, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](263, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](264, "\u2022 Window Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](265, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](266, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](267, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](268, "\u2022 Canvas");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](269, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](270, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](271, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](272, "\u2022 Car & Wall decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](273, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](274, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](275, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](276, "\u2022 Frosted Films");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](277, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](278, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](279, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](280, "\u2022 Wall Vinyls");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](281, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](282, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](283, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](284, "\u2022 Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](285, "img", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](286, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](287, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](288, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](289, "img", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](290, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](291, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](292, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](293, "img", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](294, "div", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](295, "p", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](296, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](297, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](298, "p", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](299, "Most of the business prefer printed signs are attractive and one of the most effective ways to improve brand presence. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](300, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](301, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](302, " Printed signs have a huge customizable option with respect to size, shape, style or graphic, and signs with printed, painted, or embossed faces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](303, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](304, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](305, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](306, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](307, "\u2022 Coroplast Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](308, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](309, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](310, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](311, "\u2022 Aluminum Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](312, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](313, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](314, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](315, "\u2022 Posters & Styrene Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](316, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](317, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](318, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](319, "\u2022 Foam Board Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](320, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](321, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](322, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](323, "\u2022 Framed Banners & Standees");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](324, "img", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](325, "div", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](326, "img", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](327, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](328, "img", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](329, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](330, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](331, "div", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](332, "img", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](333, "div", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](334, "p", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](335, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](336, "PRINT MEDIA");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](337, "p", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](338, "When it comes to business communications services, we can do it all. With a complete range of products and services at your disposal, we can help you get your message out to your customers, employees and vendors a like. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](339, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](340, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](341, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](342, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](343, "\u2022 Business Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](344, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](345, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](346, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](347, "\u2022 Letter Heads");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](348, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](349, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](350, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](351, "\u2022 Envelopes");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](352, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](353, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](354, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](355, "\u2022 Post Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](356, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](357, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](358, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](359, "\u2022 Presentation folders");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](360, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](361, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](362, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](363, "\u2022 Flyers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](364, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](365, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](366, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](367, "\u2022 Brochures");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](368, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](369, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](370, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](371, "\u2022 Bookmarks");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](372, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](373, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](374, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](375, "\u2022 Booklets");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](376, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](377, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](378, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](379, "\u2022 Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](380, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](381, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](382, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](383, "\u2022 Door Hangers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](384, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](385, "li", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](386, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](387, "\u2022 Tent Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](388, "img", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](389, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](390, "img", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](391, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](392, "img", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](393, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](193);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__["HeaderComponent"], _imageSlider_components_imageSlider5_imageSlider5_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider5Component"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%]{\r\n    width: 100%; \r\n    height: 600px; \r\n    margin-top: -45px;\r\n    \r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%]{\r\n        width: 100%; \r\n        height: 500px; \r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.digital_marketing_2_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 40%;\r\n    margin-left: 50%;\r\n    margin-top: -16%;\r\n}\r\n\r\n.social_media_marketing_1_img[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    height: 90%;\r\n    margin-top: -10%;\r\n}\r\n\r\n.website_design_2_img[_ngcontent-%COMP%]{\r\n    width: 80%;\r\n    height: 80%;\r\n    \r\n}\r\n\r\n.seo_management_1_img[_ngcontent-%COMP%]{\r\n    margin-top: 7%;\r\n    width: 95%;\r\n    height: 95%;\r\n}\r\n\r\n.google_ads_management[_ngcontent-%COMP%]{\r\n    margin-top: -0%;\r\n}\r\n\r\n.seo_management[_ngcontent-%COMP%]{\r\n    margin-top: -8.2%;\r\n}\r\n\r\n.google_ads_management_1_img[_ngcontent-%COMP%]{\r\n    width: 80%;\r\n    height: 80%;\r\n}\r\n\r\n.google_ads_descr[_ngcontent-%COMP%]{\r\n    padding-right: 8%;\r\n    margin-top: 8%;\r\n}\r\n\r\n.google_ads_management_2_img[_ngcontent-%COMP%]{\r\n    margin-left: 70%;\r\n    margin-top: -20%;\r\n    width: 50%;\r\n    height: 50%;\r\n}\r\n\r\n.website_design[_ngcontent-%COMP%]{\r\n    margin-top: -4%;\r\n}\r\n\r\n.wide_format_printing2[_ngcontent-%COMP%]{\r\n    margin-top: 1.5%;\r\n    margin-bottom: 1%;\r\n}\r\n\r\n.wide_format_iimmgg_1[_ngcontent-%COMP%]{\r\n    width: 80%;\r\n    height: 25%;\r\n    rotate: calc(-20deg);\r\n    z-index: 0 !important;\r\n    margin-top: 350% !important;\r\n    margin-left: 50% !important;\r\n}\r\n\r\n@media(min-width:600px){\r\n    .wide_format_iimmgg_1[_ngcontent-%COMP%]{\r\n        width: 80%;\r\n        height: 20%;\r\n        rotate: calc(-20deg);\r\n        z-index: 0 !important;\r\n        margin-top: 400% !important;\r\n        margin-left: 50% !important;\r\n    }\r\n}\r\n\r\n.widedesc[_ngcontent-%COMP%]{\r\n    padding-right: 10%;\r\n}\r\n\r\n.wide_format_printing_1_img[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n    height: 100%;\r\n    margin-left: -10%;\r\n}\r\n\r\n.wide_format_printing_2_img[_ngcontent-%COMP%]{\r\n    width: 360%;\r\n    height: 100%;\r\n    margin-left: -13%;\r\n    \r\n}\r\n\r\n.signs_2_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 90%;\r\n}\r\n\r\n.signs_descr[_ngcontent-%COMP%]{\r\n    padding-right: 8%;\r\n    \r\n}\r\n\r\n.print_media[_ngcontent-%COMP%]{\r\n    padding-left: 10%;\r\n    padding-top: 4%;\r\n}\r\n\r\n.print_media_main[_ngcontent-%COMP%]{\r\n    padding-top: 5%;\r\n    padding-bottom: 6%;\r\n}\r\n\r\n.signs[_ngcontent-%COMP%]{\r\n    margin-top: 4%;\r\n    margin-bottom: 8%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n}\r\n\r\n.center_section25[_ngcontent-%COMP%]{\r\n    margin-bottom: -6%;\r\n    width: 100%;\r\n}\r\n\r\n\r\n\r\n.center_section_1[_ngcontent-%COMP%]{\r\n    margin-top: -15%;\r\n    width: 100%;\r\n}\r\n\r\n.center_section_2[_ngcontent-%COMP%]{\r\n    margin-top: -10%;\r\n    width: 100%;\r\n}\r\n\r\n.center_section_2_mobile[_ngcontent-%COMP%]{\r\n    margin-top: 74%;\r\n}\r\n\r\n.center_section_img_mobile[_ngcontent-%COMP%]{\r\n    margin-top: 3%;\r\n}\r\n\r\n.digital_marketing_1_img[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    padding-left: 5%;\r\n}\r\n\r\n.sig_wayfin_descr[_ngcontent-%COMP%]{\r\n    padding-right: 10%;\r\n}\r\n\r\n.wideuls[_ngcontent-%COMP%]{\r\n    padding-left: -15% !important;\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9wcmludC1tZWRpYS9wcmludC1tZWRpYS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFDQTtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQU1BO0lBQ0ksV0FBVztJQUNYLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsbUJBQW1CO0FBQ3ZCOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsVUFBVTtJQUNWLFdBQVc7QUFDZjs7QUFDQTtJQUNJLGVBQWU7QUFDbkI7O0FBQ0E7SUFDSSxpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsZ0JBQWdCO0lBQ2hCLFVBQVU7SUFDVixXQUFXO0FBQ2Y7O0FBQ0E7SUFDSSxlQUFlO0FBQ25COztBQUdBO0lBQ0ksZ0JBQWdCO0lBQ2hCLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsb0JBQW9CO0lBQ3BCLHFCQUFxQjtJQUNyQiwyQkFBMkI7SUFDM0IsMkJBQTJCO0FBQy9COztBQUVBO0lBQ0k7UUFDSSxVQUFVO1FBQ1YsV0FBVztRQUNYLG9CQUFvQjtRQUNwQixxQkFBcUI7UUFDckIsMkJBQTJCO1FBQzNCLDJCQUEyQjtJQUMvQjtBQUNKOztBQUdBO0lBQ0ksa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFlBQVk7SUFDWixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsWUFBWTtJQUNaLGlCQUFpQjtJQUNqQixvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztBQUNmOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLGlCQUFpQjtJQUNqQixlQUFlO0FBQ25COztBQUVBO0lBQ0ksZUFBZTtJQUNmLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLGNBQWM7SUFDZCxpQkFBaUI7QUFDckI7O0FBR0E7SUFDSSxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsV0FBVztBQUNmOztBQUVBOzs7R0FHRzs7QUFHSDtJQUNJLGdCQUFnQjtJQUNoQixXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsV0FBVztBQUNmOztBQUdBO0lBQ0ksZUFBZTtBQUNuQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsZ0JBQWdCO0FBQ3BCOztBQUdBO0lBQ0ksa0JBQWtCO0FBQ3RCOztBQUNBO0lBQ0ksNkJBQTZCO0FBQ2pDIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9wcmludC1tZWRpYS9wcmludC1tZWRpYS5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNDVMSUdIVC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE3NUJPTEQuVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbWVkaXVtcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE2NU1FRElVTS5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdyZWd1bGFyJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTU1UkVHVUxBUi5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZXJtYWlkJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L01lcm1haWQxMDAxLnR0ZlwiKTtcclxufVxyXG5cclxuLnRvcF9zZXJ2aWNlX2ZvbnRtZWRpdW0ge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG59XHJcblxyXG5cclxucCB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcbmgyIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMyB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDQge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg1IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNiB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDEge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG4uaG9tZV9jYXJvdXNlbHtcclxuICAgIHdpZHRoOiAxMDAlOyBcclxuICAgIGhlaWdodDogNjAwcHg7IFxyXG4gICAgbWFyZ2luLXRvcDogLTQ1cHg7XHJcbiAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG59XHJcblxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcclxuICAgIC5ob21lX2Nhcm91c2Vse1xyXG4gICAgICAgIHdpZHRoOiAxMDAlOyBcclxuICAgICAgICBoZWlnaHQ6IDUwMHB4OyBcclxuICAgICAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgICAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG4gICAgfVxyXG59XHJcblxyXG4uZGlnaXRhbF9tYXJrZXRpbmdfMl9pbWd7XHJcbiAgICB3aWR0aDogNDAlO1xyXG4gICAgaGVpZ2h0OiA0MCU7XHJcbiAgICBtYXJnaW4tbGVmdDogNTAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTE2JTtcclxufVxyXG5cclxuLnNvY2lhbF9tZWRpYV9tYXJrZXRpbmdfMV9pbWd7XHJcbiAgICB3aWR0aDogOTAlO1xyXG4gICAgaGVpZ2h0OiA5MCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTAlO1xyXG59XHJcblxyXG4ud2Vic2l0ZV9kZXNpZ25fMl9pbWd7XHJcbiAgICB3aWR0aDogODAlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiAtNyU7ICovXHJcbn1cclxuXHJcbi5zZW9fbWFuYWdlbWVudF8xX2ltZ3tcclxuICAgIG1hcmdpbi10b3A6IDclO1xyXG4gICAgd2lkdGg6IDk1JTtcclxuICAgIGhlaWdodDogOTUlO1xyXG59XHJcbi5nb29nbGVfYWRzX21hbmFnZW1lbnR7XHJcbiAgICBtYXJnaW4tdG9wOiAtMCU7XHJcbn1cclxuLnNlb19tYW5hZ2VtZW50e1xyXG4gICAgbWFyZ2luLXRvcDogLTguMiU7XHJcbn1cclxuXHJcbi5nb29nbGVfYWRzX21hbmFnZW1lbnRfMV9pbWd7XHJcbiAgICB3aWR0aDogODAlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbn1cclxuXHJcbi5nb29nbGVfYWRzX2Rlc2Nye1xyXG4gICAgcGFkZGluZy1yaWdodDogOCU7XHJcbiAgICBtYXJnaW4tdG9wOiA4JTtcclxufVxyXG5cclxuLmdvb2dsZV9hZHNfbWFuYWdlbWVudF8yX2ltZ3tcclxuICAgIG1hcmdpbi1sZWZ0OiA3MCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMjAlO1xyXG4gICAgd2lkdGg6IDUwJTtcclxuICAgIGhlaWdodDogNTAlO1xyXG59XHJcbi53ZWJzaXRlX2Rlc2lnbntcclxuICAgIG1hcmdpbi10b3A6IC00JTtcclxufVxyXG5cclxuXHJcbi53aWRlX2Zvcm1hdF9wcmludGluZzJ7XHJcbiAgICBtYXJnaW4tdG9wOiAxLjUlO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMSU7XHJcbn1cclxuXHJcbi53aWRlX2Zvcm1hdF9paW1tZ2dfMXtcclxuICAgIHdpZHRoOiA4MCU7XHJcbiAgICBoZWlnaHQ6IDI1JTtcclxuICAgIHJvdGF0ZTogY2FsYygtMjBkZWcpO1xyXG4gICAgei1pbmRleDogMCAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luLXRvcDogMzUwJSAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDUwJSAhaW1wb3J0YW50O1xyXG59XHJcblxyXG5AbWVkaWEobWluLXdpZHRoOjYwMHB4KXtcclxuICAgIC53aWRlX2Zvcm1hdF9paW1tZ2dfMXtcclxuICAgICAgICB3aWR0aDogODAlO1xyXG4gICAgICAgIGhlaWdodDogMjAlO1xyXG4gICAgICAgIHJvdGF0ZTogY2FsYygtMjBkZWcpO1xyXG4gICAgICAgIHotaW5kZXg6IDAgIWltcG9ydGFudDtcclxuICAgICAgICBtYXJnaW4tdG9wOiA0MDAlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgbWFyZ2luLWxlZnQ6IDUwJSAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG59XHJcblxyXG5cclxuLndpZGVkZXNje1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlO1xyXG59XHJcblxyXG4ud2lkZV9mb3JtYXRfcHJpbnRpbmdfMV9pbWd7XHJcbiAgICB3aWR0aDogNzAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IC0xMCU7XHJcbn1cclxuXHJcbi53aWRlX2Zvcm1hdF9wcmludGluZ18yX2ltZ3tcclxuICAgIHdpZHRoOiAzNjAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IC0xMyU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiAyJTsgKi9cclxufVxyXG5cclxuLnNpZ25zXzJfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDkwJTtcclxufVxyXG5cclxuLnNpZ25zX2Rlc2Nye1xyXG4gICAgcGFkZGluZy1yaWdodDogOCU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiA4JTsgKi9cclxufVxyXG5cclxuLnByaW50X21lZGlhe1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxMCU7XHJcbiAgICBwYWRkaW5nLXRvcDogNCU7XHJcbn1cclxuXHJcbi5wcmludF9tZWRpYV9tYWlue1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDYlO1xyXG59XHJcblxyXG4uc2lnbnN7XHJcbiAgICBtYXJnaW4tdG9wOiA0JTtcclxuICAgIG1hcmdpbi1ib3R0b206IDglO1xyXG59XHJcblxyXG5cclxuLmNlbnRlcl9zZWN0aW9ue1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbjI1e1xyXG4gICAgbWFyZ2luLWJvdHRvbTogLTYlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi8qIC5jaG5sX2Rlc2Nye1xyXG4gICAgbWFyZ2luLWxlZnQ6IDUlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn0gKi9cclxuXHJcblxyXG4uY2VudGVyX3NlY3Rpb25fMXtcclxuICAgIG1hcmdpbi10b3A6IC0xNSU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uXzJ7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTAlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcblxyXG4uY2VudGVyX3NlY3Rpb25fMl9tb2JpbGV7XHJcbiAgICBtYXJnaW4tdG9wOiA3NCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9pbWdfbW9iaWxle1xyXG4gICAgbWFyZ2luLXRvcDogMyU7XHJcbn1cclxuXHJcbi5kaWdpdGFsX21hcmtldGluZ18xX2ltZ3tcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDUlO1xyXG59XHJcblxyXG5cclxuLnNpZ193YXlmaW5fZGVzY3J7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMCU7XHJcbn1cclxuLndpZGV1bHN7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IC0xNSUgIWltcG9ydGFudDtcclxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](PrintMediaComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-print-media',
                templateUrl: './print-media.component.html',
                styleUrls: ['./print-media.component.css']
            }]
    }], function () { return []; }, null); })();


/***/ }),

/***/ "LiFY":
/*!*****************************************************************************!*\
  !*** ./src/app/components/digital-marketing/digital-marketing.component.ts ***!
  \*****************************************************************************/
/*! exports provided: DigitalMarketingComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DigitalMarketingComponent", function() { return DigitalMarketingComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./imageSlider/components/imageSlider4/imageSlider4.component */ "3TxW");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");





class DigitalMarketingComponent {
    constructor() {
        this.slides = [
            { url: '/assets/images/Updated_Images/Asset 1.png', title: 'beach' },
        ];
    }
    ngOnInit() {
    }
}
DigitalMarketingComponent.ɵfac = function DigitalMarketingComponent_Factory(t) { return new (t || DigitalMarketingComponent)(); };
DigitalMarketingComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: DigitalMarketingComponent, selectors: [["app-digital-marketing"]], decls: 239, vars: 2, consts: [[1, "about-us", "pb-6", "hide_in_mobile"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_4"], [1, "container-fluid", "mt-8", "signage_design_service_one"], [1, "about-image-box", "pt-8"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-7"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 21.png", "alt", "", 1, "digital_marketing_1_img"], [1, "col-lg-5", "mb-4", "mt-3", "sig_wayfin_descr"], [1, "m-0", 2, "font-size", "55px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "position-relative"], [1, "about-content"], [1, "mb-2", "pb-2", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [2, "font-size", "33px", "font-family", "'regular',sans-serif , sans-serif"], [1, "", 2, "font-size", "30px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3.png", "alt", "", 1, "digital_marketing_2_img"], ["id", "socialMediaMarketingID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "social_mdia_mrkting_background_wide_format_2"], [1, "row", "chnl_letters"], [1, "col-md-6", "chnl_descr"], [2, "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "mt-3", "chnl", 2, "font-size", "35px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "col-md-6", "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 2001.png", "alt", "", 1, "social_media_marketing_1_img"], ["id", "websitedesignID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_2"], [1, "container-fluid", "website_design"], [1, "row", "box_signs"], [1, "col-md-7", "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 110055.png", "alt", "", 1, "website_design_2_img"], [1, "col-md-5"], [2, "margin-top", "3%", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "mt-3", "webdesc", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["id", "seomanagementID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_3"], [1, "social_mdia_mrkting_background222", "seo_management"], [1, "row"], [1, "col-md-5", "pylon_decr"], [2, "margin-top", "10%", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "mt-3", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 110753.png", "alt", "", 1, "seo_management_1_img"], ["id", "googleadsID"], [1, "google_ads_management"], [1, "col-md-7"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 114607.png", "alt", "", 1, "google_ads_management_1_img"], [1, "col-md-5", "google_ads_descr"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 151.png", "alt", "", 1, "google_ads_management_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_42"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile"], [1, "", 2, "margin-top", "5% !important"], [1, ""], [1, "container", "mt-4"], [1, "about-image-box"], [1, "col-lg-7", "col-sm-12", "mb-4", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_14.png", "alt", ""], [1, "col-lg-4", "col-sm-12", "mt-3"], [1, "m-0", 2, "font-size", "30px", "color", "black", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "box-shadow", "position-relative"], [1, "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], [2, "font-size", "30px", "font-family", "'regular' , sans-serif"], [1, "mobilediscription", 2, "font-size", "20px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3.png", "alt", "", 1, ""], [1, "col-lg-1"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_img"], [1, "mt-5"], [1, "col-md-6", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_15.png", "alt", ""], [1, "col-md-3", "mobie_marketing_strategy"], [1, "", 2, "margin-top", "0px", "font-size", "30px", "color", "black", "font-family", "mermaid"], [1, "mt-3", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 511.png", "alt", "", 1, ""], [1, "col-md-3", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_16.png", "alt", "", 1, "p-3"], ["loading", "lazy", "src", "assets/images/demo_18.png", "alt", ""], [1, "", 2, "margin-top", "50px", "font-size", "30px", "color", "black", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 131.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_17.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_19.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 4144.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_20.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_22.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 1888.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_21.png", "alt", ""]], template: function DigitalMarketingComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider4", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "img", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "DIGITAL MARKETING");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "We at Microprint bring you the whole package, no matter what industry you\u2019re in, we can help you create a mark in your industry by digital marketing opportunities in-order to gain maximum visibility and reach your target audience at the right time and generate unbelievable sales. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Our Digital Marketing solutions offer");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "li", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "\u2022 Social Media Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](25, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "li", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "\u2022 Website Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](29, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "li", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "\u2022 SEO management");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](33, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "li", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "\u2022 Google Ads management");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](37, "img", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "img", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, "SOCIAL MEDIA MARKETING");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](46, "p", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](47, "Our social media consultants believe that any content that goes up on social media should serve a purpose and not just be a vanity. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](48, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](49, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](50, " We specialize in social media management & we have a simpler approach which is thoroughly focussed on achieving results. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](51, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](52, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, " We come prepared with results that gives you a clear idea on your spends, business generated, leads and more. . ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](55, "img", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](57, "img", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](58, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](61, "img", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](62, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](63, "p", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](64, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, "WEBSITE DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "p", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](67, "We offer Web-Design services that proves to be a fast, easy, affordable, reliable and responsive approach towards attracting new clients. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](68, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](69, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](70, " Our team is 100% client-focussed, be it for a fully functioning complex e-commerce website or a small one pager website. We commit to serve every client with the same enthusiasm before, during and after the web-development process. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](71, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](72, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](73, " We believe that website development program is a huge investment and we make your investment appear fruitful over time. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](74, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](76, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](77, "div", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](78, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](79, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](80, "p", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](81, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](82, "SEO MANAGEMENT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](83, "p", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](84, "Search Engine Optimization is an essential part of the digital world which generates maximum leads just by being in the top list of google searches. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](85, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](86, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](87, " 95% of users use a search engine & with Googleconstantly updating their algorithms, it becomes difficult to stay at the top of the list. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](88, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](89, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](90, " We have tools and resources that can help us change the numbers and put you on the top of the search list, thus helping you generate business. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](91, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](92, "img", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "div", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](94, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](96, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](97, "div", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](98, "img", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](99, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](100, "p", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](101, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](102, "GOOGLE ADS MANAGEMENT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](103, "p", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](104, "We have exceptional services to offer for the growth of your business by creating targeted Google Ads campaigns. This ensures that the companies are visible on the web and get maximum reach and visibility. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](105, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](106, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](107, " With our talented team on board and lot of experience in managing Google Ads Campaign, we naturally guarantee that our clients shall get the best possible results that not only generate revenue, but bring brand awareness and provide best possible results. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](108, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](109, "img", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](110, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](111, "img", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](112, "section", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](113, "div", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](114, "image-slider4", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](115, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](116, "img", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](117, "div", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](118, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](119, "div", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](120, "div", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](121, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](122, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](123, "img", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](125, "p", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](126, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](127, "DIGITAL MARKETING");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](128, "div", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](129, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](130, "p", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](131, "We at Microprint bring you the whole package, no matter what industry you\u2019re in, we can help you create a mark in your industry by digital marketing opportunities in-order to gain maximum visibility and reach your target audience at the right time and generate unbelievable sales. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](132, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](133, "p", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](134, "Our Digital Marketing solutions offer");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](135, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](136, "li", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](137, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](138, "\u2022 Social Media Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](139, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "li", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](141, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](142, "\u2022 Website Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](143, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](144, "li", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](145, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](146, "\u2022 SEO management");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](147, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](148, "li", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](149, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](150, "\u2022 Google Ads management");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](151, "img", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](152, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](153, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](154, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "div", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](156, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](157, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](158, "img", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](160, "p", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](161, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](162, "Social Media Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](163, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](164, "Our social media consultants believe that any content that goes up on social media should serve a purpose and not just be a vanity. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](165, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](166, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](167, " We specialize in social media management & we have a simpler approach which is thoroughly focussed on achieving results. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](168, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](169, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](170, " We come prepared with results that gives you a clear idea on your spends, business generated, leads and more. . ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](171, "img", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](172, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](173, "img", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](174, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](175, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](176, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](177, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](178, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](179, "img", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](180, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](181, "p", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](182, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](183, "Website Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](184, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](185, "We offer Web-Design services that proves to be a fast, easy, affordable, reliable and responsive approach towards attracting new clients. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](186, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](187, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](188, " Our team is 100% client-focussed, be it for a fully functioning complex e-commerce website or a small one pager website. We commit to serve every client with the same enthusiasm before, during and after the web-development process. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](189, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](190, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](191, " We believe that website development program is a huge investment and we make your investment appear fruitful over time. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](192, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](193, "img", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](194, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](195, "img", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](196, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](197, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](198, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](199, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](200, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](201, "img", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](202, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](203, "p", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](204, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](205, "SEO MANAGEMENT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](206, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](207, "Search Engine Optimization is an essential part of the digital world which generates maximum leads just by being in the top list of google searches. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](208, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](209, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](210, " 95% of users use a search engine & with Googleconstantly updating their algorithms, it becomes difficult to stay at the top of the list. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](211, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](212, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](213, " We have tools and resources that can help us change the numbers and put you on the top of the search list, thus helping you generate business. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](214, "img", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](215, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](216, "img", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](217, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](218, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](219, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](220, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](221, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](222, "img", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](223, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](224, "p", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](225, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](226, "GOOGLE ADS MANAGEMENT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](227, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](228, "We have exceptional services to offer for the growth of your business by creating targeted Google Ads campaigns. This ensures that the companies are visible on the web and get maximum reach and visibility. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](229, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](230, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](231, " With our talented team on board and lot of experience in managing Google Ads Campaign, we naturally guarantee that our clients shall get the best possible results that not only generate revenue, but bring brand awareness and provide best possible results. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](232, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](233, "img", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](234, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](235, "img", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](236, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](237, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](238, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](112);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__["HeaderComponent"], _imageSlider_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider4Component"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%]{\r\n    width: 100%; \r\n    height: 600px; \r\n    margin-top: -45px;\r\n    \r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%]{\r\n        width: 100%; \r\n        height: 500px; \r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.digital_marketing_1_img[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    margin-left: 5%;\r\n}\r\n\r\n.digital_marketing_2_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 40%;\r\n    margin-left: 65%;\r\n    margin-top: -28%;\r\n}\r\n\r\n.webdesc[_ngcontent-%COMP%]{\r\n    margin-right: 10%;\r\n}\r\n\r\n.website_design_2_img[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    height: 90%;\r\n    \r\n}\r\n\r\n.seo_management_1_img[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    height: 90%;\r\n}\r\n\r\n.google_ads_management[_ngcontent-%COMP%]{\r\n    margin-top: -0%;\r\n}\r\n\r\n\r\n\r\n.google_ads_management_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\n.google_ads_descr[_ngcontent-%COMP%]{\r\n    padding-right: 8%;\r\n    margin-top: 2%;\r\n    padding-bottom: 3%;\r\n}\r\n\r\n.google_ads_management_2_img[_ngcontent-%COMP%]{\r\n    margin-left: 80%;\r\n    margin-top: -20%;\r\n    width: 40%;\r\n    height: 40%;\r\n}\r\n\r\n.website_design[_ngcontent-%COMP%]{\r\n    margin-top: 2%;\r\n}\r\n\r\n.signange_wayfinding_img[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n    height: 70%;\r\n    margin-left: 20%;\r\n}\r\n\r\n.sig_wayfin_descr[_ngcontent-%COMP%]{\r\n    padding-right: 3%;\r\n}\r\n\r\n.signange_wayfinding_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.signange_wayfinding_2_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.social_media_marketing_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-top: 1%;\r\n    margin-left: -13%;\r\n}\r\n\r\n.chnl_letters[_ngcontent-%COMP%]{\r\n    padding-top: 4%;\r\n    padding-bottom: 2%;\r\n}\r\n\r\n.chnl_descr[_ngcontent-%COMP%]{\r\n    padding-left: 5%;\r\n}\r\n\r\n.chnl[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n}\r\n\r\n.channel_letters_1_img[_ngcontent-%COMP%]{\r\n    width: 10%;\r\n    height: 25%;\r\n}\r\n\r\n.channel_letters_2_img[_ngcontent-%COMP%]{\r\n    width: 10%;\r\n    height: 25%;\r\n    margin-left: 20%;\r\n    margin-right: -20%;\r\n}\r\n\r\n.channel_letters_3_img[_ngcontent-%COMP%]{\r\n    width: 20%;\r\n    height: 40%;\r\n    margin-top: 15%;\r\n    margin-left: -10%;\r\n    margin-right: 25%;\r\n}\r\n\r\n\r\n\r\n.channel_letters_4_img[_ngcontent-%COMP%]{\r\n    width: 25%;\r\n    height: 80%;\r\n    \r\n    margin-left: 15%;\r\n    margin-right: -14%;\r\n}\r\n\r\n.channel_letters_5_img[_ngcontent-%COMP%]{\r\n    width: 20%;\r\n    height: 70%;\r\n    \r\n    \r\n}\r\n\r\n.box_signs[_ngcontent-%COMP%]{\r\n    \r\n    \r\n}\r\n\r\n.box_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 50%;\r\n    height: 80%;\r\n    z-index: 1;\r\n}\r\n\r\n.box_signs_2_img[_ngcontent-%COMP%]{\r\n    width: 50%;\r\n    height: 50%;\r\n    margin-left: -16%;\r\n    margin-top: 10%;\r\n}\r\n\r\n.pylon_signs[_ngcontent-%COMP%]{\r\n    height: 100% !important;\r\n    padding-left: 3%;\r\n    padding-right: 3%;\r\n}\r\n\r\n.col_img[_ngcontent-%COMP%]{\r\n    display: flex;\r\n    flex-direction: column;\r\n    \r\n    height: 83%;\r\n    margin-left: 70%;\r\n}\r\n\r\n.pylonsigns_1_img[_ngcontent-%COMP%]{\r\n    width: 35%;\r\n    height: 83%;\r\n    margin-left: -5%;\r\n    \r\n    position: absolute;\r\n    z-index: 1;\r\n}\r\n\r\n.pylonsigns_2_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 83%;\r\n    margin-left: 12%;\r\n    margin-right: auto;\r\n    margin-top: auto;\r\n    margin-bottom: 0;\r\n    position: absolute;\r\n    z-index: 0;\r\n    overflow: hidden !important;\r\n}\r\n\r\n.pylonsigns_3_img[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n    height: 30%;\r\n    margin-left: 25%;\r\n    z-index: 1;\r\n    \r\n    rotate: calc(90deg);\r\n}\r\n\r\n.pylonsigns_4_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 70%;\r\n    \r\n    z-index: 1;\r\n}\r\n\r\n.pylon_decr[_ngcontent-%COMP%]{\r\n    padding-top: 2%;\r\n    padding-left: 5%;\r\n    padding-right: 2%;\r\n}\r\n\r\n.neon_signs_descr[_ngcontent-%COMP%]{\r\n    \r\n    justify-content:center ;\r\n    padding-top: 5%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.neon_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.pylon_signs[_ngcontent-%COMP%], .box_signs_main[_ngcontent-%COMP%], .chennal_letters_main[_ngcontent-%COMP%]{\r\n    margin-top: -9.9%;\r\n}\r\n\r\n.lit_signs_descr[_ngcontent-%COMP%]{\r\n    justify-content:center ;\r\n    padding-top: 5%;\r\n    padding-left: 5%;\r\n}\r\n\r\n.lit_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 95%;\r\n}\r\n\r\n.wayfinding_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 70%;\r\n}\r\n\r\n.wayfinding_signs_2_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 11%;\r\n    margin-left: 60%;\r\n}\r\n\r\n.wayfinding_signs_4_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 11%;\r\n    margin-left: 30%;\r\n    margin-top: -6%;\r\n    position: absolute;\r\n}\r\n\r\n.wayfinding_signs_3_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 20%;\r\n    margin-top: -15%;\r\n    margin-left: 60%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-bottom: -8%;\r\n}\r\n\r\n.center_section_2[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    \r\n}\r\n\r\n.center_section_3[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -6%;\r\n}\r\n\r\n.center_section_4[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -1%;\r\n}\r\n\r\n.center_section_42[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: 3%;\r\n}\r\n\r\n.center_section_mobile[_ngcontent-%COMP%]{\r\n    margin-top: 74%;\r\n}\r\n\r\n.center_section_mobile_img[_ngcontent-%COMP%]{\r\n    margin-top: 3%;\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9kaWdpdGFsLW1hcmtldGluZy9kaWdpdGFsLW1hcmtldGluZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFDQTtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQU1BO0lBQ0ksV0FBVztJQUNYLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsbUJBQW1CO0FBQ3ZCOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFDQTtJQUNJLFVBQVU7SUFDVixlQUFlO0FBQ25COztBQUNBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUNBO0lBQ0ksZUFBZTtBQUNuQjs7QUFFQTs7R0FFRzs7QUFFSDtJQUNJLFdBQVc7SUFDWCxZQUFZO0FBQ2hCOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLGNBQWM7SUFDZCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsZ0JBQWdCO0lBQ2hCLFVBQVU7SUFDVixXQUFXO0FBQ2Y7O0FBQ0E7SUFDSSxjQUFjO0FBQ2xCOztBQVNBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztBQUNmOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxZQUFZO0lBQ1osY0FBYztJQUNkLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLGVBQWU7SUFDZixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxlQUFlO0lBQ2YsaUJBQWlCO0lBQ2pCLGlCQUFpQjtBQUNyQjs7QUFFQTs7R0FFRzs7QUFFSDtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsc0JBQXNCO0lBQ3RCLGdCQUFnQjtJQUNoQixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLHNCQUFzQjtJQUN0QixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsd0JBQXdCO0FBQzVCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGlCQUFpQjtJQUNqQixlQUFlO0FBQ25COztBQUVBO0lBQ0ksdUJBQXVCO0lBQ3ZCLGdCQUFnQjtJQUNoQixpQkFBaUI7QUFDckI7O0FBR0E7SUFDSSxhQUFhO0lBQ2Isc0JBQXNCO0lBQ3RCLGdCQUFnQjtJQUNoQixXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztJQUNYLGdCQUFnQjtJQUNoQixrQkFBa0I7SUFDbEIsZ0JBQWdCO0lBQ2hCLGdCQUFnQjtJQUNoQixrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLDJCQUEyQjtBQUMvQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLFVBQVU7SUFDViw4QkFBOEI7SUFDOUIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7SUFDWCxzQkFBc0I7SUFDdEIsVUFBVTtBQUNkOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGdCQUFnQjtJQUNoQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSw0QkFBNEI7SUFDNUIsdUJBQXVCO0lBQ3ZCLGVBQWU7SUFDZixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztBQUNmOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksdUJBQXVCO0lBQ3ZCLGVBQWU7SUFDZixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztBQUNmOztBQUdBO0lBQ0ksV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsZUFBZTtJQUNmLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLGdCQUFnQjtBQUNwQjs7QUFHQTtJQUNJLFdBQVc7SUFDWCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksV0FBVztJQUNYLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksZUFBZTtBQUNuQjs7QUFHQTtJQUNJLGNBQWM7QUFDbEIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2RpZ2l0YWwtbWFya2V0aW5nL2RpZ2l0YWwtbWFya2V0aW5nLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE0NUxJR0hULlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTc1Qk9MRC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZWRpdW1zJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTY1TUVESVVNLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNTVSRUdVTEFSLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ21lcm1haWQnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvTWVybWFpZDEwMDEudHRmXCIpO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfZm9udG1lZGl1bSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxufVxyXG5cclxuaDIge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmgzIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNCB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDUge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg2IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5ob21lX2Nhcm91c2Vse1xyXG4gICAgd2lkdGg6IDEwMCU7IFxyXG4gICAgaGVpZ2h0OiA2MDBweDsgXHJcbiAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgIC8qIG1hcmdpbjogMCBhdXRvICovXHJcbn1cclxuXHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDo3MDBweCkge1xyXG4gICAgLmhvbWVfY2Fyb3VzZWx7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7IFxyXG4gICAgICAgIGhlaWdodDogNTAwcHg7IFxyXG4gICAgICAgIG1hcmdpbi10b3A6IC00NXB4O1xyXG4gICAgICAgIC8qIG1hcmdpbjogMCBhdXRvICovXHJcbiAgICB9XHJcbn1cclxuLmRpZ2l0YWxfbWFya2V0aW5nXzFfaW1ne1xyXG4gICAgd2lkdGg6IDkwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiA1JTtcclxufVxyXG4uZGlnaXRhbF9tYXJrZXRpbmdfMl9pbWd7XHJcbiAgICB3aWR0aDogNDAlO1xyXG4gICAgaGVpZ2h0OiA0MCU7XHJcbiAgICBtYXJnaW4tbGVmdDogNjUlO1xyXG4gICAgbWFyZ2luLXRvcDogLTI4JTtcclxufVxyXG5cclxuLndlYmRlc2N7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IDEwJTtcclxufVxyXG5cclxuLndlYnNpdGVfZGVzaWduXzJfaW1ne1xyXG4gICAgd2lkdGg6IDkwJTtcclxuICAgIGhlaWdodDogOTAlO1xyXG4gICAgLyogbWFyZ2luLXRvcDogLTclOyAqL1xyXG59XHJcblxyXG4uc2VvX21hbmFnZW1lbnRfMV9pbWd7XHJcbiAgICB3aWR0aDogOTAlO1xyXG4gICAgaGVpZ2h0OiA5MCU7XHJcbn1cclxuLmdvb2dsZV9hZHNfbWFuYWdlbWVudHtcclxuICAgIG1hcmdpbi10b3A6IC0wJTtcclxufVxyXG5cclxuLyogLnNlb19tYW5hZ2VtZW50e1xyXG4gICAgbWFyZ2luLXRvcDogLTE1JTtcclxufSAqL1xyXG5cclxuLmdvb2dsZV9hZHNfbWFuYWdlbWVudF8xX2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG59XHJcblxyXG4uZ29vZ2xlX2Fkc19kZXNjcntcclxuICAgIHBhZGRpbmctcmlnaHQ6IDglO1xyXG4gICAgbWFyZ2luLXRvcDogMiU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogMyU7XHJcbn1cclxuXHJcbi5nb29nbGVfYWRzX21hbmFnZW1lbnRfMl9pbWd7XHJcbiAgICBtYXJnaW4tbGVmdDogODAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTIwJTtcclxuICAgIHdpZHRoOiA0MCU7XHJcbiAgICBoZWlnaHQ6IDQwJTtcclxufVxyXG4ud2Vic2l0ZV9kZXNpZ257XHJcbiAgICBtYXJnaW4tdG9wOiAyJTtcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5zaWduYW5nZV93YXlmaW5kaW5nX2ltZ3tcclxuICAgIHdpZHRoOiA3MCU7XHJcbiAgICBoZWlnaHQ6IDcwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAyMCU7XHJcbn1cclxuXHJcbi5zaWdfd2F5ZmluX2Rlc2Nye1xyXG4gICAgcGFkZGluZy1yaWdodDogMyU7XHJcbn1cclxuXHJcbi5zaWduYW5nZV93YXlmaW5kaW5nXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDgwJTtcclxufVxyXG5cclxuLnNpZ25hbmdlX3dheWZpbmRpbmdfMl9pbWd7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogODAlO1xyXG59XHJcblxyXG4uc29jaWFsX21lZGlhX21hcmtldGluZ18xX2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMSU7XHJcbiAgICBtYXJnaW4tbGVmdDogLTEzJTtcclxufVxyXG5cclxuLmNobmxfbGV0dGVyc3tcclxuICAgIHBhZGRpbmctdG9wOiA0JTtcclxuICAgIHBhZGRpbmctYm90dG9tOiAyJTtcclxufVxyXG5cclxuLmNobmxfZGVzY3J7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDUlO1xyXG59XHJcblxyXG4uY2hubHtcclxuICAgIHdpZHRoOiA3MCU7XHJcbn1cclxuXHJcbi5jaGFubmVsX2xldHRlcnNfMV9pbWd7XHJcbiAgICB3aWR0aDogMTAlO1xyXG4gICAgaGVpZ2h0OiAyNSU7XHJcbn1cclxuXHJcbi5jaGFubmVsX2xldHRlcnNfMl9pbWd7XHJcbiAgICB3aWR0aDogMTAlO1xyXG4gICAgaGVpZ2h0OiAyNSU7XHJcbiAgICBtYXJnaW4tbGVmdDogMjAlO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAtMjAlO1xyXG59XHJcblxyXG4uY2hhbm5lbF9sZXR0ZXJzXzNfaW1ne1xyXG4gICAgd2lkdGg6IDIwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMTUlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IC0xMCU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IDI1JTtcclxufVxyXG5cclxuLyogLmNobm5lbF90d29fMl9pbWdze1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAtODAlO1xyXG59ICovXHJcblxyXG4uY2hhbm5lbF9sZXR0ZXJzXzRfaW1ne1xyXG4gICAgd2lkdGg6IDI1JTtcclxuICAgIGhlaWdodDogODAlO1xyXG4gICAgLyogbWFyZ2luLXRvcDogLTMwJTsgKi9cclxuICAgIG1hcmdpbi1sZWZ0OiAxNSU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IC0xNCU7XHJcbn1cclxuXHJcbi5jaGFubmVsX2xldHRlcnNfNV9pbWd7XHJcbiAgICB3aWR0aDogMjAlO1xyXG4gICAgaGVpZ2h0OiA3MCU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiAtMzAlOyAqL1xyXG4gICAgLyogbWFyZ2luLWxlZnQ6IDUlOyAqL1xyXG59XHJcblxyXG4uYm94X3NpZ25ze1xyXG4gICAgLyogcGFkZGluZy10b3A6IC01JTsgKi9cclxuICAgIC8qIHBhZGRpbmctYm90dG9tOiAzJTsgKi9cclxufVxyXG5cclxuLmJveF9zaWduc18xX2ltZ3tcclxuICAgIHdpZHRoOiA1MCU7XHJcbiAgICBoZWlnaHQ6IDgwJTtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5ib3hfc2lnbnNfMl9pbWd7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiA1MCU7XHJcbiAgICBtYXJnaW4tbGVmdDogLTE2JTtcclxuICAgIG1hcmdpbi10b3A6IDEwJTtcclxufVxyXG5cclxuLnB5bG9uX3NpZ25ze1xyXG4gICAgaGVpZ2h0OiAxMDAlICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDMlO1xyXG4gICAgcGFkZGluZy1yaWdodDogMyU7XHJcbn1cclxuXHJcblxyXG4uY29sX2ltZ3tcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgLyogd2lkdGg6IDcwJTsgKi9cclxuICAgIGhlaWdodDogODMlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDcwJTtcclxufVxyXG5cclxuLnB5bG9uc2lnbnNfMV9pbWd7XHJcbiAgICB3aWR0aDogMzUlO1xyXG4gICAgaGVpZ2h0OiA4MyU7XHJcbiAgICBtYXJnaW4tbGVmdDogLTUlO1xyXG4gICAgLyogbWFyZ2luLWJvdHRvbTogMDsgKi9cclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5weWxvbnNpZ25zXzJfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDgzJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAxMiU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IGF1dG87XHJcbiAgICBtYXJnaW4tdG9wOiBhdXRvO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5weWxvbnNpZ25zXzNfaW1ne1xyXG4gICAgd2lkdGg6IDcwJTtcclxuICAgIGhlaWdodDogMzAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDI1JTtcclxuICAgIHotaW5kZXg6IDE7XHJcbiAgICAvKiB0cmFuc2Zvcm06IHJvdGF0ZSg0NWRlZyk7ICovXHJcbiAgICByb3RhdGU6IGNhbGMoOTBkZWcpO1xyXG59XHJcblxyXG4ucHlsb25zaWduc180X2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiA3MCU7XHJcbiAgICAvKiBtYXJnaW4tbGVmdDogMjUlOyAqL1xyXG4gICAgei1pbmRleDogMTtcclxufVxyXG5cclxuLnB5bG9uX2RlY3J7XHJcbiAgICBwYWRkaW5nLXRvcDogMiU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDUlO1xyXG4gICAgcGFkZGluZy1yaWdodDogMiU7XHJcbn1cclxuXHJcbi5uZW9uX3NpZ25zX2Rlc2Nye1xyXG4gICAgLyogdmVydGljYWwtYWxpZ246IG1pZGRsZTsgKi9cclxuICAgIGp1c3RpZnktY29udGVudDpjZW50ZXIgO1xyXG4gICAgcGFkZGluZy10b3A6IDUlO1xyXG4gICAgcGFkZGluZy1yaWdodDogNSU7XHJcbn1cclxuXHJcbi5uZW9uX3NpZ25zXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDgwJTtcclxufVxyXG5cclxuLnB5bG9uX3NpZ25zLCAuYm94X3NpZ25zX21haW4sIC5jaGVubmFsX2xldHRlcnNfbWFpbntcclxuICAgIG1hcmdpbi10b3A6IC05LjklO1xyXG59XHJcblxyXG4ubGl0X3NpZ25zX2Rlc2Nye1xyXG4gICAganVzdGlmeS1jb250ZW50OmNlbnRlciA7XHJcbiAgICBwYWRkaW5nLXRvcDogNSU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDUlO1xyXG59XHJcblxyXG4ubGl0X3NpZ25zXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDk1JTtcclxufVxyXG5cclxuXHJcbi53YXlmaW5kaW5nX3NpZ25zXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDcwJTtcclxufVxyXG5cclxuLndheWZpbmRpbmdfc2lnbnNfMl9pbWd7XHJcbiAgICB3aWR0aDogNDAlO1xyXG4gICAgaGVpZ2h0OiAxMSU7XHJcbiAgICBtYXJnaW4tbGVmdDogNjAlO1xyXG59XHJcblxyXG4ud2F5ZmluZGluZ19zaWduc180X2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMSU7XHJcbiAgICBtYXJnaW4tbGVmdDogMzAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTYlO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG59XHJcblxyXG4ud2F5ZmluZGluZ19zaWduc18zX2ltZ3tcclxuICAgIHdpZHRoOiA0MCU7XHJcbiAgICBoZWlnaHQ6IDIwJTtcclxuICAgIG1hcmdpbi10b3A6IC0xNSU7XHJcbiAgICBtYXJnaW4tbGVmdDogNjAlO1xyXG59XHJcblxyXG5cclxuLmNlbnRlcl9zZWN0aW9ue1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAtOCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl8ye1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiAtMyU7ICovXHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl8ze1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtNiU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl80e1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMSU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl80MntcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMyU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGV7XHJcbiAgICBtYXJnaW4tdG9wOiA3NCU7XHJcbn1cclxuXHJcblxyXG4uY2VudGVyX3NlY3Rpb25fbW9iaWxlX2ltZ3tcclxuICAgIG1hcmdpbi10b3A6IDMlO1xyXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](DigitalMarketingComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-digital-marketing',
                templateUrl: './digital-marketing.component.html',
                styleUrls: ['./digital-marketing.component.css']
            }]
    }], function () { return []; }, null); })();


/***/ }),

/***/ "Nouw":
/*!*********************************************************************************************************!*\
  !*** ./src/app/components/service-second/imageSlider/components/imageSlider2/imageSlider2.component.ts ***!
  \*********************************************************************************************************/
/*! exports provided: ImageSlider2Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider2Component", function() { return ImageSlider2Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider2Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider2Component.ɵfac = function ImageSlider2Component_Factory(t) { return new (t || ImageSlider2Component)(); };
ImageSlider2Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider2Component, selectors: [["image-slider2"]], inputs: { slides: "slides" }, decls: 12, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "name", "h3"], [1, "name2", "h3"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"]], template: function ImageSlider2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Signage &");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "Signage &");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 28%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -780px;\n  font-size: 150px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 10%;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -20px;\n  font-size: 170px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 18%;\n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n  \n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .leftArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  .rightArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  \n  .leftArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .rightArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px ;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 11%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -390px !important;\n    font-size: 50px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 5% !important;\n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 50px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 15% !important;\n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zZXJ2aWNlLXNlY29uZC9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyMi9pbWFnZVNsaWRlcjIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0Qiw0QkFBNEI7RUFDNUIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFFBQVE7RUFDUiw2QkFBNkI7RUFDN0IsV0FBVztFQUNYLGVBQWU7RUFDZixXQUFXO0VBQ1gsVUFBVTtFQUNWLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixVQUFVO0VBQ1YsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1osVUFBVTtBQUNaOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGdCQUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZUFBZTtFQUNmLFlBQVk7RUFDWixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGVBQWU7RUFDZixrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixnQkFBZ0I7RUFDaEIsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixtQkFBbUI7RUFDbkIsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsaUJBQWlCO0VBQ2pCLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsOEJBQThCO0VBQzlCLGdDQUFnQztFQUNoQyxnQkFBZ0I7RUFDaEIsbUJBQW1CO0VBQ25CLGdCQUFnQjs7QUFFbEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsOENBQThDO0FBQ2hEOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRTtJQUNFLFdBQVc7SUFDWCxZQUFZO0lBQ1osbUJBQW1CO0lBQ25CLHNCQUFzQjtJQUN0QixpQ0FBaUM7RUFDbkM7RUFDQTtJQUNFLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0UsYUFBYTtFQUNmO0VBQ0E7SUFDRSxhQUFhO0VBQ2Y7RUFDQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLDZCQUE2QjtJQUM3QixVQUFVO0lBQ1YsZUFBZTtJQUNmLFdBQVc7SUFDWCxVQUFVO0lBQ1YsZUFBZTtFQUNqQjtFQUNBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFlBQVk7SUFDWixlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCO0VBQ0E7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixtQkFBbUI7RUFDckI7RUFDQTtJQUNFLFlBQVk7SUFDWixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQiw2QkFBNkI7RUFDL0I7O0VBRUE7SUFDRSw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLHNCQUFzQjtJQUN0QiwyQkFBMkI7SUFDM0IsOEJBQThCO0lBQzlCLDBCQUEwQjtFQUM1Qjs7RUFFQTtJQUNFLDJCQUEyQjtJQUMzQiwwQkFBMEI7SUFDMUIsNkJBQTZCO0lBQzdCLHlDQUF5QztJQUN6QywyQ0FBMkM7SUFDM0MsMkJBQTJCO0lBQzNCLDhCQUE4QjtJQUM5QiwyQkFBMkI7RUFDN0I7O0FBRUYiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3NlcnZpY2Utc2Vjb25kL2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXIyL2ltYWdlU2xpZGVyMi5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgbWFyZ2luLXRvcDogLTUwcHggIWltcG9ydGFudDtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAxMDAlO1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDYwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IDEwNXB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogNDBweDtcbn1cblxuLnNsaWRldGV4dCB7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIG1hcmdpbi1sZWZ0OiAyOCU7XG4gIC8qIG1hcmdpbjogYXV0bzsgKi9cbn1cblxuLmNlbnRlciB7XG4gIGFsaWduLXNlbGY6IGNlbnRlcjtcbn1cblxuLm5hbWUge1xuICBtYXJnaW4tdG9wOiAtNzgwcHg7XG4gIGZvbnQtc2l6ZTogMTUwcHg7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXdlaWdodDogODAwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogMTAlO1xufVxuXG4ubmFtZTIge1xuICBtYXJnaW4tdG9wOiAtMjBweDtcbiAgZm9udC1zaXplOiAxNzBweDtcbiAgY29sb3I6IHRyYW5zcGFyZW50O1xuICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHg7XG4gIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlO1xuICBmb250LXdlaWdodDogODAwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogMTglO1xuXG59XG5cblxuQGZvbnQtZmFjZSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmXCIpO1xufVxuXG5oMiB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgLyogZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XG4gIHNyYzogdXJsKGFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmKSAhaW1wb3J0YW50O1xuICBjb2xvcjogcmdiKDEzLCA2MiwgOTIpICFpbXBvcnRhbnQ7ICovXG59XG5cbmgzIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNCB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDUge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg2IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oMSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuLmNlbnRlcjIge1xuICBkaXNwbGF5OiBub25lO1xufVxuLmxlZnRBcnJvdzJ7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4ucmlnaHRBcnJvdzJ7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KSB7XG4gIC5zbGlkZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAxMzAlO1xuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgICAvKiBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7ICovXG4gIH1cbiAgLmRvdHNDb250YWluZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgbWFyZ2luLXRvcDogLTgwcHg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIH1cbiAgXG4gIC5jZW50ZXIge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgLmxlZnRBcnJvd3tcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC5yaWdodEFycm93e1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgXG4gIC5sZWZ0QXJyb3cye1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDMwJTtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtNTAlKTtcbiAgICBsZWZ0OiAxMnB4O1xuICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICB6LWluZGV4OiAxO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAucmlnaHRBcnJvdzJ7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIHJpZ2h0OiAxMnB4IDtcbiAgICBmb250LXNpemU6IDI1cHg7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgei1pbmRleDogMTtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLmNlbnRlcjIge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcbiAgICBwYWRkaW5nLWxlZnQ6IDE1cHg7XG4gICAgcGFkZGluZy1yaWdodDogMTVweDtcbiAgfVxuICAuc2xpZGV0ZXh0MiB7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIGZvbnQtc2l6ZTogMzBweDtcbiAgICBmb250LXN0eWxlOiBpdGFsaWM7XG4gICAgbWFyZ2luLWxlZnQ6IDExJTtcbiAgICAvKiB3aWR0aDogMTAwcHggIWltcG9ydGFudDsgKi9cbiAgfVxuXG4gIC5uYW1lMjEge1xuICAgIG1hcmdpbi10b3A6IC0zOTBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNTBweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiAjZmZmICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDtcbiAgICBtYXJnaW4tbGVmdDogNSUgIWltcG9ydGFudDtcbiAgfVxuXG4gIC5uYW1lMjIge1xuICAgIG1hcmdpbi10b3A6IDEwcHggIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDUwcHggIWltcG9ydGFudDtcbiAgICBjb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHggIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDAgIWltcG9ydGFudDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyICFpbXBvcnRhbnQ7XG4gICAgbWFyZ2luLWxlZnQ6IDE1JSAhaW1wb3J0YW50O1xuICB9XG5cbn0iXX0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider2Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider2',
                templateUrl: './imageSlider2.component.html',
                styleUrls: ['./imageSlider2.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "OkGh":
/*!******************************************************************************!*\
  !*** ./src/app/components/service-second/imageSlider/imageSlider2.module.ts ***!
  \******************************************************************************/
/*! exports provided: ImageSlider2Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider2Module", function() { return ImageSlider2Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider2/imageSlider2.component */ "Nouw");




class ImageSlider2Module {
}
ImageSlider2Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider2Module });
ImageSlider2Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider2Module_Factory(t) { return new (t || ImageSlider2Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider2Module, { declarations: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider2Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]],
                declarations: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "PHV/":
/*!*************************************************************!*\
  !*** ./src/app/components/parts/footer/footer.component.ts ***!
  \*************************************************************/
/*! exports provided: FooterComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FooterComponent", function() { return FooterComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "ofXK");




const _c0 = function () { return ["/graphic-design"]; };
const _c1 = function () { return ["/digital-marketing"]; };
const _c2 = function () { return ["/signage-wayfinding"]; };
const _c3 = function () { return ["/print-media"]; };
class FooterComponent {
    constructor(route, viewportScroller) {
        this.route = route;
        this.viewportScroller = viewportScroller;
    }
    ngOnInit() {
        this.route.fragment.subscribe((fragment) => {
            if (fragment) {
                this.viewportScroller.scrollToAnchor(fragment);
            }
        });
    }
}
FooterComponent.ɵfac = function FooterComponent_Factory(t) { return new (t || FooterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__["ActivatedRoute"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_common__WEBPACK_IMPORTED_MODULE_2__["ViewportScroller"])); };
FooterComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: FooterComponent, selectors: [["app-footer"]], decls: 520, vars: 140, consts: [[1, "pt-5", "foootteerrr", "mobilefooter", "hide_in_mobile", 2, "margin-top", "-50px !important"], [1, "footer-upper", "footer_dot_img", "pb-4"], [1, "container-fluid", "newfooteerr"], [1, "row"], [1, "col-md-3", "align-self-center"], [1, "footer-about"], ["src", "assets/images/Microprint Logo.png", "alt", "", 1, "footerIcon"], [1, "col-md-3", 2, "padding", "0"], [1, "black", "services", "h3", 2, "border-bottom", "10px solid rgb(240, 88, 113) !important", "color", "rgb(23, 24, 27)", "font-weight", "700", "font-size", "33px"], [1, "black", "servicesMobile"], [1, "d-flex", "serviceLineMobile"], [1, "ln1", 2, "border-top", "3px solid rgb(240, 88, 113)"], [1, "ln1", 2, "border-top", "3px solid rgb(238, 238, 95)"], [1, "ln1", 2, "border-top", "3px solid rgb(80, 135, 80)"], [1, "servicelinks"], [1, "h4", 2, "font-size", "25px"], [2, "color", "rgb(27, 41, 71)", "font-weight", "800"], ["fragment", "brandingANDidentity", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "marketingANDStrategy", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "packagingDesign", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "publicationEnvironment", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "environmentalGraphic", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "illustrationID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], [1, "servicelinks", "footDigit"], ["fragment", "socialMediaMarketingID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "websitedesignID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "seomanagementID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "googleadsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], [1, "mt-7", "servicelinks"], ["fragment", "channellettersID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "boxsignsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "pylonsignsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "neonsignsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "litsignsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "wayfindingsignsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], [1, "black", "hide_in_mobile", 2, "border-bottom", "10px solid rgb(238, 238, 95) !important"], [1, "mt-2", "servicelinks"], ["fragment", "wide_format_printing", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "signsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "publicationCollateralsID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], ["fragment", "printMediaID", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px", 3, "routerLink"], [1, "black", "services", "h3", 2, "border-bottom", "10px solid rgb(39, 137, 58) !important", "color", "rgb(27, 41, 71)", "font-weight", "700", "font-size", "33px"], ["href", "about-us.html", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px"], [1, "fa", "fa-map-marker", 2, "color", "red"], ["href", "about-us.html", 2, "color", "black", "font-family", "'regular', sans-serif !important", "font-size", "20px"], [1, "fa", "fa-phone", 2, "color", "yellow"], [1, "fa", "fa-inbox", 2, "color", "lightblue"], [1, "mt-2servicelinks"], [1, "d-flex"], [1, "p-2"], ["href", "#"], ["aria-hidden", "true", 1, "fab", "fa-facebook", 2, "font-size", "35px", "color", "rgb(181, 104, 117)"], ["aria-hidden", "true", 1, "fab", "fa-instagram", 2, "font-size", "35px", "color", "rgb(181, 104, 117)"], [1, "h6", 2, "color", "#717171", "font-size", "15px"], [1, "h6", 2, "color", "black", "font-weight", "600", "font-size", "15px"], ["routerLink", "/home", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px"], ["routerLink", "/about", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px"], ["routerLink", "/graphic-design", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px"], ["routerLink", "/contact", 2, "color", "rgb(73, 73, 73)", "font-family", "'regular', sans-serif !important", "font-size", "20px"], ["src", "assets/images/Updated_Images/Asset 1511.png", "alt", "", 1, "footer_img"], [1, "d-flex", "serviceLineMobile11"], [1, "ln11", 2, "border-top", "3px solid rgb(240, 88, 113)"], [1, "ln11", 2, "border-top", "3px solid rgb(238, 238, 95)"], [1, "ln11", 2, "border-top", "3px solid rgb(80, 135, 80)"], [1, "footer-copyright", "pt-2", "pb-2"], [1, "align-items-center"], [1, "copyright-text", "footerMobile"], [1, "m-0", "black", "h5"], [1, "mobilefooter", "hide_in_pc", 2, "margin-top", "-20% !important"], [1, "footer-upper", "foootteerrr", "pb-4"], [1, ""], [1, "col-md-3", "align-self-center", "col-sm-12", "mt-4", "mb-4"], [1, "col-md-3", "col-sm-12", "mb-4", 2, "padding", "0"], [1, "black", "services", 2, "border-bottom", "10px solid rgb(240, 88, 113) !important", "color", "rgb(27, 41, 71)", "font-weight", "700"], [1, "black", "servicesMobile", "h3"], [1, "d-flex", "serviceLineMobilecontact"], [1, "ln1", 2, "border-top", "5px solid rgb(240, 88, 113)"], [1, "ln1", 2, "border-top", "5px solid rgb(238, 238, 95)"], [1, "ln1", 2, "border-top", "5px solid rgb(80, 135, 80)"], [1, "h4", "mobilediscription"], ["fragment", "brandingANDidentity", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "marketingANDStrategy", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "packagingDesign", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "publicationEnvironment", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "environmentalGraphic", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "illustrationID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "socialMediaMarketingID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "websitedesignID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "seomanagementID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "googleadsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "channellettersID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "boxsignsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "pylonsignsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "neonsignsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "litsignsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "wayfindingsignsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "wide_format_printing", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "signsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "publicationCollateralsID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], ["fragment", "printMediaID", 1, "h5", "mobilediscription", 2, "color", "black", 3, "routerLink"], [1, "black", "services", 2, "border-bottom", "10px solid rgb(39, 137, 58) !important", "color", "rgb(27, 41, 71)", "font-weight", "700"], [1, "fa", "fa-map-marker", "footer_icns", 2, "color", "red"], ["href", "about-us.html", 1, "h5", "mobilediscription", 2, "color", "black"], [1, "fa", "fa-phone", "footer_icns", 2, "color", "yellow"], [1, "fa", "fa-inbox", "footer_icns", 2, "color", "lightblue"], ["routerLink", "/home", 1, "h5", "mobilediscription", 2, "color", "black"], ["routerLink", "/about", 1, "h5", "mobilediscription", 2, "color", "black"], ["routerLink", "/graphic-design", 1, "h5", "mobilediscription", 2, "color", "black"], ["routerLink", "/contact", 1, "h5", "mobilediscription", 2, "color", "black"], [1, "d-flex", "justify-content-center"], ["aria-hidden", "true", 1, "fab", "fa-facebook", 2, "font-size", "45px", "color", "rgb(181, 104, 117)"], ["aria-hidden", "true", 1, "fab", "fa-instagram", 2, "font-size", "45px", "color", "rgb(181, 104, 117)"], [1, "h6", "mobilediscription", 2, "color", "#717171"], [1, "h6", "mobilediscription", 2, "color", "black", "font-weight", "600"], [1, "m-0", "black", "h5", "mobilediscription"]], template: function FooterComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "footer", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "img", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, " SERVICES ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "h3", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, " SERVICES ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](13, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](15, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "ul", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "a", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Branding & Identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](23, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "a", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "Marketing & Strategy");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "a", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "Packaging Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](31, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "a", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "Publication Collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](35, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "a", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "Environmental Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "a", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, "Illustrations");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "ul", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](45, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "Digital Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "a", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](49, "Social Media Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](50, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](51, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "a", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, "Website Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](54, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](55, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "a", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](57, "SEO (Search Engine Optimization)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](58, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "a", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](61, "Google Ads");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](62, "ul", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](63, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](64, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, "Signage & Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](67, "a", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](68, "Channel Letters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](69, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](71, "a", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](72, "Box Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](73, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](74, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "a", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](76, "Pylon Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](77, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](78, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](79, "a", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](80, "Neon Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](81, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](82, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](83, "a", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](84, "Lit Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](85, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](86, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](87, "a", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](88, "Wayfinding Signage");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](89, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](90, "h3", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](91, " \u00A0");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](92, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](94, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](95, "Wide Format Printing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](96, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](97, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](98, "Floor Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](99, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](100, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](101, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](102, "Banners & Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](103, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](104, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](105, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](106, "Pull-up Banners");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](107, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](108, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](109, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](110, "Magnet Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](111, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](112, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](113, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](114, "Window Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](115, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](116, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](117, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](118, "Canvas & Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](119, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](120, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](121, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](122, "Car & Wall Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](123, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](125, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](126, "Frosted Films & Wall Vinyls");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](127, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](128, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](129, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](130, "Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](131, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](132, "a", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](133, "Coroplast Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](134, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](135, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](136, "a", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](137, "Aluminum Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](138, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](139, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "a", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](141, "Posters & Styrene Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](142, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](143, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](144, "a", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](145, "Foam Board Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](146, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](147, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](148, "a", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](149, "Framed Banners & Standees");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](150, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](151, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](152, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](153, "Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](154, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "a", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](156, "Stationary Collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](157, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](158, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "a", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](160, "Presentation Folders");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](161, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](162, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](163, "a", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](164, "Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](165, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](166, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](167, "a", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](168, "Tent Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](169, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](170, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](171, "a", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](172, "Brochures & Booklets");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](173, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](174, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](175, "a", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](176, "Door Hangers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](177, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](178, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](179, " CONTACT US ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](180, "h3", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](181, " CONTACT US ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](182, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](183, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](184, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](185, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](186, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](187, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](188, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](189, "Main Office");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](190, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](191, "a", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](192, "i", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](193, " \u00A02224 Albert St, Regina, SK S4P 2V2. Saskatchewan, CA");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](194, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](195, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](196, "a", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](197, "i", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](198, " \u00A0+1 (306) 525 8878");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](199, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](200, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](201, "a", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](202, "i", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](203, " \u00A0info@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](204, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](205, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](206, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](207, "Branch Office");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](208, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](209, "a", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](210, "i", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](211, " \u00A0+1 (587) 524 9592");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](212, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](213, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](214, "a", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](215, "i", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](216, " \u00A0info@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](217, "ul", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](218, "div", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](219, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](220, "li", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](221, "a", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](222, "i", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](223, "li", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](224, "a", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](225, "i", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](226, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](227, "h6", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](228, "Follow. like. Share.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](229, "h6", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](230, "@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](231, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](232, "p", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](233, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](234, "Quick Links");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](235, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](236, "a", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](237, "Home");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](238, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](239, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](240, "a", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](241, "About");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](242, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](243, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](244, "a", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](245, "Services");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](246, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](247, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](248, "a", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](249, "Contact");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](250, "img", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](251, "div", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](252, "div", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](253, "div", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](254, "div", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](255, "div", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](256, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](257, "div", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](258, "p", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](259, "2024 \u00A9 Copyright. All rights reserved.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](260, "footer", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](261, "div", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](262, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](263, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](264, "div", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](265, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](266, "img", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](267, "div", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](268, "h3", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](269, " SERVICES ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](270, "h3", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](271, " SERVICES ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](272, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](273, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](274, "div", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](275, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](276, "ul", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](277, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](278, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](279, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](280, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](281, "a", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](282, "Branding & Identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](283, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](284, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](285, "a", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](286, "Marketing & Strategy");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](287, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](288, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](289, "a", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](290, "Packaging Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](291, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](292, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](293, "a", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](294, "Publication Collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](295, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](296, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](297, "a", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](298, "Environmental Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](299, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](300, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](301, "a", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](302, "Illustrations");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](303, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](304, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](305, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](306, "Difital Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](307, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](308, "a", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](309, "Social Media Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](310, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](311, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](312, "a", 87);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](313, "Website Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](314, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](315, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](316, "a", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](317, "SEO (Search Engine Optimization)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](318, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](319, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](320, "a", 89);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](321, "Google Ads");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](322, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](323, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](324, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](325, "Signage & Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](326, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](327, "a", 90);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](328, "Channel Letters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](329, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](330, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](331, "a", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](332, "Box Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](333, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](334, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](335, "a", 92);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](336, "Pylon Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](337, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](338, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](339, "a", 93);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](340, "Neon Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](341, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](342, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](343, "a", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](344, "Lit Sign");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](345, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](346, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](347, "a", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](348, "Wayfinding Signage");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](349, "div", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](350, "h3", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](351, " \u00A0");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](352, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](353, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](354, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](355, "Wide Format Printing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](356, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](357, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](358, "Floor Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](359, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](360, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](361, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](362, "Banners & Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](363, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](364, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](365, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](366, "Pull-up Banners");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](367, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](368, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](369, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](370, "Magnet Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](371, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](372, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](373, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](374, "Window Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](375, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](376, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](377, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](378, "Canvas & Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](379, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](380, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](381, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](382, "Car & Wall Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](383, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](384, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](385, "a", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](386, "Frosted Films & Wall Vinyls");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](387, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](388, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](389, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](390, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](391, "Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](392, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](393, "a", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](394, "Coroplast Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](395, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](396, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](397, "a", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](398, "Aluminum Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](399, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](400, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](401, "a", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](402, "Posters & Styrene Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](403, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](404, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](405, "a", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](406, "Foam Board Signs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](407, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](408, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](409, "a", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](410, "Framed Banners & Standees");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](411, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](412, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](413, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](414, "Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](415, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](416, "a", 98);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](417, "Stationary Collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](418, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](419, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](420, "a", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](421, "Presentation Folders");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](422, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](423, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](424, "a", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](425, "Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](426, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](427, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](428, "a", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](429, "Tent Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](430, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](431, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](432, "a", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](433, "Brochures & Booklets");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](434, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](435, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](436, "a", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](437, "Door Hangers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](438, "div", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](439, "h3", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](440, " CONTACT US ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](441, "h3", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](442, " CONTACT US ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](443, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](444, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](445, "div", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](446, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](447, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](448, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](449, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](450, "Main Office");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](451, "li", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](452, "i", 101);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](453, "a", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](454, "2224 Albert St, Regina, SK S4P 2V2. Saskatchewan, CA");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](455, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](456, "li", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](457, "i", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](458, "a", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](459, "+1 (306) 525 8878");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](460, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](461, "li", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](462, "i", 104);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](463, "a", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](464, "info@microprint.ca");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](465, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](466, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](467, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](468, "Branch Office");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](469, "li", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](470, "i", 101);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](471, "a", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](472, "9353 50 St NW #15, Edmonton, AB T6B 2L5. Alberta, CA");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](473, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](474, "li", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](475, "i", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](476, "a", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](477, "+1 (587) 524 9592");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](478, "ul", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](479, "p", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](480, "b", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](481, "Quick Links");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](482, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](483, "a", 105);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](484, "Home");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](485, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](486, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](487, "a", 106);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](488, "About");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](489, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](490, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](491, "a", 107);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](492, "Services");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](493, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](494, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](495, "a", 108);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](496, "Contact");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](497, "ul", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](498, "div", 109);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](499, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](500, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](501, "a", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](502, "i", 110);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](503, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](504, "a", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](505, "i", 111);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](506, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](507, "h6", 112);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](508, "Follow. like. Share.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](509, "h6", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](510, "@microprint.ca ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](511, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](512, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](513, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](514, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](515, "div", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](516, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](517, "div", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](518, "p", 114);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](519, "2024 \u00A9 Copyright. All rights reserved.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](70, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](71, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](72, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](73, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](74, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](75, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](76, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](77, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](78, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](79, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](80, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](81, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](82, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](83, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](84, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](85, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](86, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](87, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](88, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](89, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](90, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](91, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](92, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](93, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](94, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](95, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](96, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](97, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](98, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](99, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](100, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](101, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](102, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](103, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](104, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](106);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](105, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](106, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](107, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](108, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](109, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](110, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](111, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](112, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](113, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](114, _c1));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](115, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](116, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](117, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](118, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](119, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](120, _c2));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](121, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](122, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](123, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](124, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](125, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](126, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](127, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](128, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](129, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](130, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](131, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](132, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](133, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](134, _c0));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](135, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](136, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](137, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](138, _c3));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](139, _c3));
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterLinkWithHref"]], styles: [".signageandgraphicdesignForFooter[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    \r\n    display: table;\r\n    margin: 0;\r\n    max-width: none;\r\n    \r\n    \r\n\r\n    \r\n    background: url(\"/assets/images/BACKGROUND\\ IMAGE.jpg\");\r\n    \r\n    background-repeat: no-repeat;\r\n    \r\n    \r\n    \r\n    \r\n}\r\n\r\n.footer_icns[_ngcontent-%COMP%]{\r\n    margin-top: 4%;\r\n    font-size: 20px !important;\r\n}\r\n\r\n.footer_img[_ngcontent-%COMP%]{\r\n    width: 20%;\r\n    \r\n    margin-top: -20%;\r\n    \r\n    margin-left: 95% !important;\r\n}\r\n\r\n.footDigit[_ngcontent-%COMP%]{\r\n    margin-top: 20%;\r\n}\r\n\r\n.newfooteerr[_ngcontent-%COMP%]{\r\n    padding-left: 15%;\r\n    padding-right: 15%;\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9wYXJ0cy9mb290ZXIvZm9vdGVyLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUNBO0lBQ0ksV0FBVztJQUNYLG1CQUFtQjtJQUNuQixjQUFjO0lBQ2QsU0FBUztJQUNULGVBQWU7SUFDZiwrQkFBK0I7SUFDL0IsbUJBQW1COztJQUVuQixhQUFhO0lBQ2IsdURBQXVEO0lBQ3ZELGtCQUFrQjtJQUNsQiw0QkFBNEI7SUFDNUIsa0NBQWtDO0lBQ2xDLDhCQUE4QjtJQUM5QixrQ0FBa0M7SUFDbEMsYUFBYTtBQUNqQjs7QUFFQTtJQUNJLGNBQWM7SUFDZCwwQkFBMEI7QUFDOUI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsaUJBQWlCO0lBQ2pCLGdCQUFnQjtJQUNoQix3QkFBd0I7SUFDeEIsMkJBQTJCO0FBQy9COztBQUVBO0lBQ0ksZUFBZTtBQUNuQjs7QUFHQTtJQUNJLGlCQUFpQjtJQUNqQixrQkFBa0I7QUFDdEIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3BhcnRzL2Zvb3Rlci9mb290ZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG4uc2lnbmFnZWFuZGdyYXBoaWNkZXNpZ25Gb3JGb290ZXIge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICAvKiBwYWRkaW5nOiAwIDclOyAqL1xyXG4gICAgZGlzcGxheTogdGFibGU7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBtYXgtd2lkdGg6IG5vbmU7XHJcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiAjMzczQjQ0OyAqL1xyXG4gICAgLyogaGVpZ2h0OiAxMDB2aDsgKi9cclxuXHJcbiAgICAvKmFkZGVkIGhlcmUqL1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiL2Fzc2V0cy9pbWFnZXMvQkFDS0dST1VORFxcIElNQUdFLmpwZ1wiKTtcclxuICAgIC8qIG9wYWNpdHk6IDAuOTsgKi9cclxuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XHJcbiAgICAvKiBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0OyAqL1xyXG4gICAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogdG9wOyAqL1xyXG4gICAgLyogYmFja2dyb3VuZC1hdHRhY2htZW50OiBmaXhlZDsgKi9cclxuICAgIC8qYWRkZWQgaGVyZSovXHJcbn1cclxuXHJcbi5mb290ZXJfaWNuc3tcclxuICAgIG1hcmdpbi10b3A6IDQlO1xyXG4gICAgZm9udC1zaXplOiAyMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5mb290ZXJfaW1ne1xyXG4gICAgd2lkdGg6IDIwJTtcclxuICAgIC8qIGhlaWdodDogMjAlOyAqL1xyXG4gICAgbWFyZ2luLXRvcDogLTIwJTtcclxuICAgIC8qIG1hcmdpbi1yaWdodDogLTE1JTsgKi9cclxuICAgIG1hcmdpbi1sZWZ0OiA5NSUgIWltcG9ydGFudDtcclxufVxyXG5cclxuLmZvb3REaWdpdHtcclxuICAgIG1hcmdpbi10b3A6IDIwJTtcclxufVxyXG5cclxuXHJcbi5uZXdmb290ZWVycntcclxuICAgIHBhZGRpbmctbGVmdDogMTUlO1xyXG4gICAgcGFkZGluZy1yaWdodDogMTUlO1xyXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](FooterComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-footer',
                templateUrl: './footer.component.html',
                styleUrls: ['./footer.component.css']
            }]
    }], function () { return [{ type: _angular_router__WEBPACK_IMPORTED_MODULE_1__["ActivatedRoute"] }, { type: _angular_common__WEBPACK_IMPORTED_MODULE_2__["ViewportScroller"] }]; }, null); })();


/***/ }),

/***/ "QrRD":
/*!************************************************************************************************!*\
  !*** ./src/app/components/home/imageSlider2/components/imageSlider2/imageSlider2.component.ts ***!
  \************************************************************************************************/
/*! exports provided: ImageSlider2Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider2Component", function() { return ImageSlider2Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



function ImageSlider2Component_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider2Component_div_8_Template_div_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4); const slideIndex_r2 = ctx.index; const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](); return ctx_r3.goToSlide(slideIndex_r2); });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " \u25CF ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} }
const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider2Component {
    constructor() {
        this.slides2 = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides2.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides2.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides2[this.currentIndex].url}')`;
    }
}
ImageSlider2Component.ɵfac = function ImageSlider2Component_Factory(t) { return new (t || ImageSlider2Component)(); };
ImageSlider2Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider2Component, selectors: [["image-slidersmall"]], inputs: { slides2: "slides2" }, decls: 9, vars: 4, consts: [[1, "slider"], [1, "leftArrow", 3, "click"], [1, "rightArrow", 3, "click"], [1, "slide", 3, "ngStyle"], [1, "dotsContainer"], ["class", "dottt", 3, "click", 4, "ngFor", "ngForOf"], [1, "dottt", 3, "click"]], template: function ImageSlider2Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider2Component_Template_div_click_2_listener() { return ctx.goToPrevious(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "\u2770");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider2Component_Template_div_click_4_listener() { return ctx.goToNext(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "\u2771");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, ImageSlider2Component_div_8_Template, 2, 0, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](2, _c0, ctx.getCurrentSlideUrl()));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.slides2);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"], _angular_common__WEBPACK_IMPORTED_MODULE_1__["NgForOf"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 200px !important;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 10px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: -50px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 30px;\n}\n\n.slidetext[_ngcontent-%COMP%]{\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 350px;\n}\n\n.name[_ngcontent-%COMP%]{\n  margin-top: -400px;\n  font-size: 80px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 500px;\n}\n\n.name2[_ngcontent-%COMP%]{\n  margin-top: -20px;\n  font-size: 100px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 500px;\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src:local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ob21lL2ltYWdlU2xpZGVyMi9jb21wb25lbnRzL2ltYWdlU2xpZGVyMi9pbWFnZVNsaWRlcjIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0QixpQ0FBaUM7QUFDbkM7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixXQUFXO0VBQ1gsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixRQUFRO0VBQ1IsNkJBQTZCO0VBQzdCLFVBQVU7RUFDVixlQUFlO0VBQ2YsV0FBVztFQUNYLFVBQVU7RUFDVixlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLHdCQUF3QjtFQUN4QixVQUFVO0FBQ1o7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsWUFBWTtFQUNaLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxZQUFZO0VBQ1osZUFBZTtFQUNmLGtCQUFrQjtFQUNsQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLFdBQVc7RUFDWCxnQkFBZ0I7RUFDaEIsbUJBQW1CO0VBQ25CLGtCQUFrQjtBQUNwQjs7QUFDQTtFQUNFLGlCQUFpQjtFQUNqQixnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLDhCQUE4QjtFQUM5QixnQ0FBZ0M7RUFDaEMsZ0JBQWdCO0VBQ2hCLG1CQUFtQjtFQUNuQixrQkFBa0I7QUFDcEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsNkNBQTZDO0FBQy9DOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0IiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2hvbWUvaW1hZ2VTbGlkZXIyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXIyL2ltYWdlU2xpZGVyMi5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAyMDBweCAhaW1wb3J0YW50O1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IC01MHB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogMzBweDtcbn1cblxuLnNsaWRldGV4dHtcbiAgY29sb3I6IHdoaXRlO1xuICBmb250LXNpemU6IDMwcHg7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgbWFyZ2luLWxlZnQ6IDM1MHB4O1xufVxuXG4ubmFtZXtcbiAgbWFyZ2luLXRvcDogLTQwMHB4O1xuICBmb250LXNpemU6IDgwcHg7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXdlaWdodDogODAwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogNTAwcHg7XG59XG4ubmFtZTJ7XG4gIG1hcmdpbi10b3A6IC0yMHB4O1xuICBmb250LXNpemU6IDEwMHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiA1MDBweDtcbn1cblxuXG5AZm9udC1mYWNlIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICBzcmM6bG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZlwiKTtcbn1cblxuaDIge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG4gIC8qIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xuICBzcmM6IHVybChhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZikgIWltcG9ydGFudDtcbiAgY29sb3I6IHJnYigxMywgNjIsIDkyKSAhaW1wb3J0YW50OyAqL1xufVxuaDN7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cbmg0e1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5oNXtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuaDZ7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cbmgxe1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider2Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slidersmall',
                templateUrl: './imageSlider2.component.html',
                styleUrls: ['./imageSlider2.component.css'],
            }]
    }], null, { slides2: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "RiQS":
/*!************************************************************************************************!*\
  !*** ./src/app/components/about/imageSlider/components/imageSlider6/imageSlider6.component.ts ***!
  \************************************************************************************************/
/*! exports provided: ImageSlider6Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider6Component", function() { return ImageSlider6Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider6Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider6Component.ɵfac = function ImageSlider6Component_Factory(t) { return new (t || ImageSlider6Component)(); };
ImageSlider6Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider6Component, selectors: [["image-slider6"]], inputs: { slides: "slides" }, decls: 16, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "name", "h3"], [1, "name2", "h3"], [1, "slidetext", "h4"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"], [1, "slidetext2", "h4"]], template: function ImageSlider6Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "ABOUT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "p", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Unmatchable printing solutions for all your printing needs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "ABOUT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "US");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "Unmatchable printing solutions for all your printing needs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 45px;\n  font-style: italic;\n  \n  margin-top: 12%;\n  \n  align-items: center;\n  \n  text-align: center;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -35%;\n  font-size: 170px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  \n  \n  \n  text-align: center;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -1%;\n  font-size: 190px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  text-align: center;\n  \n  \n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n\n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .rightArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .rightArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    \n    margin-top: 18%;\n    text-align: center;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -470px !important;\n    font-size: 65px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    \n    text-align: center;\n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 60px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    text-align: center;\n    \n    \n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9hYm91dC9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyNi9pbWFnZVNsaWRlcjYuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0Qiw0QkFBNEI7RUFDNUIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFFBQVE7RUFDUiw2QkFBNkI7RUFDN0IsV0FBVztFQUNYLGVBQWU7RUFDZixXQUFXO0VBQ1gsVUFBVTtFQUNWLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixVQUFVO0VBQ1YsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1osVUFBVTtBQUNaOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGdCQUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZUFBZTtFQUNmLFlBQVk7RUFDWixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGVBQWU7RUFDZixrQkFBa0I7RUFDbEIsc0JBQXNCO0VBQ3RCLGVBQWU7O0VBRWYsbUJBQW1COztFQUVuQixrQkFBa0I7RUFDbEIsa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0Usa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsZ0JBQWdCO0VBQ2hCLGdCQUFnQjtFQUNoQixXQUFXO0VBQ1gsZ0JBQWdCO0VBQ2hCLG1CQUFtQjtFQUNuQixzQkFBc0I7RUFDdEIseUJBQXlCO0VBQ3pCLG1DQUFtQztFQUNuQyxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtFQUNsQiw4QkFBOEI7RUFDOUIsZ0NBQWdDO0VBQ2hDLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIseUJBQXlCO0VBQ3pCLHNCQUFzQjs7QUFFeEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsOENBQThDO0FBQ2hEOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBR0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBb0JHOztBQUVIO0VBQ0U7SUFDRSxXQUFXO0lBQ1gsWUFBWTtJQUNaLG1CQUFtQjtJQUNuQixzQkFBc0I7SUFDdEIsaUNBQWlDO0VBQ25DOztFQUVBO0lBQ0UsYUFBYTtJQUNiLGlCQUFpQjtJQUNqQix1QkFBdUI7RUFDekI7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUiw2QkFBNkI7SUFDN0IsVUFBVTtJQUNWLGVBQWU7SUFDZixXQUFXO0lBQ1gsVUFBVTtJQUNWLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUiw2QkFBNkI7SUFDN0IsV0FBVztJQUNYLGVBQWU7SUFDZixXQUFXO0lBQ1gsVUFBVTtJQUNWLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixtQkFBbUI7RUFDckI7O0VBRUE7SUFDRSxZQUFZO0lBQ1osZUFBZTtJQUNmLGtCQUFrQjtJQUNsQixzQkFBc0I7SUFDdEIsZUFBZTtJQUNmLGtCQUFrQjtJQUNsQiw2QkFBNkI7RUFDL0I7O0VBRUE7SUFDRSw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLHNCQUFzQjtJQUN0QiwyQkFBMkI7SUFDM0IsOEJBQThCO0lBQzlCLGlDQUFpQztJQUNqQyxrQkFBa0I7RUFDcEI7O0VBRUE7SUFDRSwyQkFBMkI7SUFDM0IsMEJBQTBCO0lBQzFCLDZCQUE2QjtJQUM3Qix5Q0FBeUM7SUFDekMsMkNBQTJDO0lBQzNDLDJCQUEyQjtJQUMzQixrQkFBa0I7SUFDbEIsb0NBQW9DO0lBQ3BDLGlDQUFpQztFQUNuQzs7QUFFRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvYWJvdXQvaW1hZ2VTbGlkZXIvY29tcG9uZW50cy9pbWFnZVNsaWRlcjYvaW1hZ2VTbGlkZXI2LmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuc2xpZGUge1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICBtYXJnaW4tdG9wOiAtNTBweCAhaW1wb3J0YW50O1xuICAvKiBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7ICovXG59XG5cbi5yaWdodEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIHJpZ2h0OiAzMnB4O1xuICBmb250LXNpemU6IDQ1cHg7XG4gIGNvbG9yOiAjZmZmO1xuICB6LWluZGV4OiAxO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5sZWZ0QXJyb3cge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtNTAlKTtcbiAgbGVmdDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uc2xpZGVyIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIHotaW5kZXg6IDE7XG59XG5cbi5kb3RzQ29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgbWFyZ2luLXRvcDogNjBweDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi5kb3R0dCB7XG4gIG1hcmdpbjogMTA1cHggM3B4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiA0MHB4O1xufVxuXG4uc2xpZGV0ZXh0IHtcbiAgY29sb3I6IHdoaXRlO1xuICBmb250LXNpemU6IDQ1cHg7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgLyogbWFyZ2luLWxlZnQ6IDI4JTsgKi9cbiAgbWFyZ2luLXRvcDogMTIlO1xuICBcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgLyogbWFyZ2luOiBhdXRvOyAqL1xufVxuXG4uY2VudGVyIHtcbiAgYWxpZ24tc2VsZjogY2VudGVyO1xufVxuXG4ubmFtZSB7XG4gIG1hcmdpbi10b3A6IC0zNSU7XG4gIGZvbnQtc2l6ZTogMTcwcHg7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXdlaWdodDogODAwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAvKiBtYXJnaW4tbGVmdDogMzUlOyAqL1xuICAvKiBhbGlnbi1pdGVtczogY2VudGVyOyAqL1xuICAvKiBhbGlnbi1zZWxmOiBjZW50ZXIgIWltcG9ydGFudDsgKi9cbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4ubmFtZTIge1xuICBtYXJnaW4tdG9wOiAtMSU7XG4gIGZvbnQtc2l6ZTogMTkwcHg7XG4gIGNvbG9yOiB0cmFuc3BhcmVudDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS13aWR0aDogM3B4O1xuICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZTtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAvKiBhbGlnbi1pdGVtczogY2VudGVyOyAqL1xuICAvKiBtYXJnaW4tbGVmdDogNDMlOyAqL1xuXG59XG5cblxuQGZvbnQtZmFjZSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmXCIpO1xufVxuXG5oMiB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbiAgLyogZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXQ7XG4gIHNyYzogdXJsKGFzc2V0cy9mb250cy9Nb250c2VycmF0LUJvbGQudHRmKSAhaW1wb3J0YW50O1xuICBjb2xvcjogcmdiKDEzLCA2MiwgOTIpICFpbXBvcnRhbnQ7ICovXG59XG5cbmgzIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNCB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDUge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg2IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oMSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuLmNlbnRlcjIge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4ubGVmdEFycm93MiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG5cbi5yaWdodEFycm93MiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG5cblxuLyogQG1lZGlhIChtaW4td2lkdGg6MTg1MHB4KSB7XG4gIC5uYW1lIHtcbiAgICBwYWRkaW5nLXRvcDogLTEwMCUgIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDEwMHB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW4tbGVmdDogMzglO1xuICB9XG5cbiAgLm5hbWUyIHtcbiAgICBtYXJnaW4tdG9wOiAtMjBweDtcbiAgICBmb250LXNpemU6IDEwMHB4O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHg7XG4gICAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIG1hcmdpbi1sZWZ0OiAzOCU7XG4gIH1cbn0gKi9cblxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcbiAgLnNsaWRlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEzMCU7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbiAgfVxuXG4gIC5kb3RzQ29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIG1hcmdpbi10b3A6IC04MHB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB9XG5cbiAgLmNlbnRlciB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuXG4gIC5sZWZ0QXJyb3cge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cblxuICAucmlnaHRBcnJvdyB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuXG4gIC5sZWZ0QXJyb3cyIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgbGVmdDogMTJweDtcbiAgICBmb250LXNpemU6IDI1cHg7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgei1pbmRleDogMTtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cblxuICAucmlnaHRBcnJvdzIge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDMwJTtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtNTAlKTtcbiAgICByaWdodDogMTJweDtcbiAgICBmb250LXNpemU6IDI1cHg7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgei1pbmRleDogMTtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cblxuICAuY2VudGVyMiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMTVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNXB4O1xuICB9XG5cbiAgLnNsaWRldGV4dDIge1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICBmb250LXNpemU6IDMwcHg7XG4gICAgZm9udC1zdHlsZTogaXRhbGljO1xuICAgIC8qIG1hcmdpbi1sZWZ0OiAxMSU7ICovXG4gICAgbWFyZ2luLXRvcDogMTglO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAvKiB3aWR0aDogMTAwcHggIWltcG9ydGFudDsgKi9cbiAgfVxuXG4gIC5uYW1lMjEge1xuICAgIG1hcmdpbi10b3A6IC00NzBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNjVweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiAjZmZmICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDtcbiAgICAvKiBtYXJnaW4tbGVmdDogMTUlICFpbXBvcnRhbnQ7ICovXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB9XG5cbiAgLm5hbWUyMiB7XG4gICAgbWFyZ2luLXRvcDogMTBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNjBweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAvKiBhbGlnbi1pdGVtczogY2VudGVyICFpbXBvcnRhbnQ7ICovXG4gICAgLyogbWFyZ2luLWxlZnQ6IDMwJSAhaW1wb3J0YW50OyAqL1xuICB9XG5cbn0iXX0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider6Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider6',
                templateUrl: './imageSlider6.component.html',
                styleUrls: ['./imageSlider6.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "Sy1n":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");



class AppComponent {
    constructor() {
        this.title = 'Microprint';
    }
}
AppComponent.ɵfac = function AppComponent_Factory(t) { return new (t || AppComponent)(); };
AppComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterOutlet"]], styles: ["\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuY3NzIn0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-root',
                templateUrl: './app.component.html',
                styleUrls: ['./app.component.css']
            }]
    }], null, null); })();


/***/ }),

/***/ "Uyn/":
/*!*********************************************************************************!*\
  !*** ./src/app/components/digital-marketing/imageSlider/imageSlider4.module.ts ***!
  \*********************************************************************************/
/*! exports provided: ImageSlider4Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider4Module", function() { return ImageSlider4Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider4/imageSlider4.component */ "3TxW");




class ImageSlider4Module {
}
ImageSlider4Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider4Module });
ImageSlider4Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider4Module_Factory(t) { return new (t || ImageSlider4Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider4Module, { declarations: [_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider4Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider4Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider4Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider4Component"]],
                declarations: [_components_imageSlider4_imageSlider4_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider4Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "VyQX":
/*!**************************************************************************************************!*\
  !*** ./src/app/components/service/imageSlider/components/imageSlider1/imageSlider1.component.ts ***!
  \**************************************************************************************************/
/*! exports provided: ImageSlider1Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider1Component", function() { return ImageSlider1Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider1Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider1Component.ɵfac = function ImageSlider1Component_Factory(t) { return new (t || ImageSlider1Component)(); };
ImageSlider1Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider1Component, selectors: [["image-slider1"]], inputs: { slides: "slides" }, decls: 12, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "name", "h3"], [1, "name2", "h3"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"]], template: function ImageSlider1Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "GRAPHIC");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "GRAPHIC");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 28%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -35%;\n  font-size: 150px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 10%;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -20px;\n  font-size: 170px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 18%;\n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n  \n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .leftArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  .rightArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  \n  .leftArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .rightArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px ;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 11%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -390px !important;\n    font-size: 50px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 5% !important;\n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 50px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 15% !important;\n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zZXJ2aWNlL2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXIxL2ltYWdlU2xpZGVyMS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBVztFQUNYLFlBQVk7RUFDWixtQkFBbUI7RUFDbkIsc0JBQXNCO0VBQ3RCLDRCQUE0QjtFQUM1QixpQ0FBaUM7QUFDbkM7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixXQUFXO0VBQ1gsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixRQUFRO0VBQ1IsNkJBQTZCO0VBQzdCLFVBQVU7RUFDVixlQUFlO0VBQ2YsV0FBVztFQUNYLFVBQVU7RUFDVixlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFlBQVk7RUFDWixVQUFVO0FBQ1o7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsWUFBWTtFQUNaLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxZQUFZO0VBQ1osZUFBZTtFQUNmLGtCQUFrQjtFQUNsQixnQkFBZ0I7RUFDaEIsa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0Usa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsZ0JBQWdCO0VBQ2hCLGdCQUFnQjtFQUNoQixXQUFXO0VBQ1gsZ0JBQWdCO0VBQ2hCLG1CQUFtQjtFQUNuQixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtFQUNsQiw4QkFBOEI7RUFDOUIsZ0NBQWdDO0VBQ2hDLGdCQUFnQjtFQUNoQixtQkFBbUI7RUFDbkIsZ0JBQWdCOztBQUVsQjs7QUFHQTtFQUNFLDJCQUEyQjtFQUMzQiw4Q0FBOEM7QUFDaEQ7O0FBRUE7RUFDRSwyQkFBMkI7RUFDM0I7O3NDQUVvQztBQUN0Qzs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLDJCQUEyQjtBQUM3Qjs7QUFFQTtFQUNFLGFBQWE7QUFDZjs7QUFDQTtFQUNFLGFBQWE7QUFDZjs7QUFDQTtFQUNFLGFBQWE7QUFDZjs7QUFFQTtFQUNFO0lBQ0UsV0FBVztJQUNYLFlBQVk7SUFDWixtQkFBbUI7SUFDbkIsc0JBQXNCO0lBQ3RCLGlDQUFpQztFQUNuQztFQUNBO0lBQ0UsYUFBYTtJQUNiLGlCQUFpQjtJQUNqQix1QkFBdUI7RUFDekI7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7RUFDQTtJQUNFLGFBQWE7RUFDZjtFQUNBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFVBQVU7SUFDVixlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCO0VBQ0E7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLFFBQVE7SUFDUiw2QkFBNkI7SUFDN0IsWUFBWTtJQUNaLGVBQWU7SUFDZixXQUFXO0lBQ1gsVUFBVTtJQUNWLGVBQWU7RUFDakI7RUFDQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsa0JBQWtCO0lBQ2xCLG1CQUFtQjtFQUNyQjtFQUNBO0lBQ0UsWUFBWTtJQUNaLGVBQWU7SUFDZixrQkFBa0I7SUFDbEIsZ0JBQWdCO0lBQ2hCLDZCQUE2QjtFQUMvQjs7RUFFQTtJQUNFLDZCQUE2QjtJQUM3QiwwQkFBMEI7SUFDMUIsc0JBQXNCO0lBQ3RCLDJCQUEyQjtJQUMzQiw4QkFBOEI7SUFDOUIsMEJBQTBCO0VBQzVCOztFQUVBO0lBQ0UsMkJBQTJCO0lBQzNCLDBCQUEwQjtJQUMxQiw2QkFBNkI7SUFDN0IseUNBQXlDO0lBQ3pDLDJDQUEyQztJQUMzQywyQkFBMkI7SUFDM0IsOEJBQThCO0lBQzlCLDJCQUEyQjtFQUM3Qjs7QUFFRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvc2VydmljZS9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyMS9pbWFnZVNsaWRlcjEuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5zbGlkZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XG4gIG1hcmdpbi10b3A6IC01MHB4ICFpbXBvcnRhbnQ7XG4gIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbn1cblxuLnJpZ2h0QXJyb3cge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtNTAlKTtcbiAgcmlnaHQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLmxlZnRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICBsZWZ0OiAzMnB4O1xuICBmb250LXNpemU6IDQ1cHg7XG4gIGNvbG9yOiAjZmZmO1xuICB6LWluZGV4OiAxO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5zbGlkZXIge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGhlaWdodDogMTAwJTtcbiAgei1pbmRleDogMTtcbn1cblxuLmRvdHNDb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBtYXJnaW4tdG9wOiA2MHB4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLmRvdHR0IHtcbiAgbWFyZ2luOiAxMDVweCAzcHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgY29sb3I6IHdoaXRlO1xuICBmb250LXNpemU6IDQwcHg7XG59XG5cbi5zbGlkZXRleHQge1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogMzBweDtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBtYXJnaW4tbGVmdDogMjglO1xuICAvKiBtYXJnaW46IGF1dG87ICovXG59XG5cbi5jZW50ZXIge1xuICBhbGlnbi1zZWxmOiBjZW50ZXI7XG59XG5cbi5uYW1lIHtcbiAgbWFyZ2luLXRvcDogLTM1JTtcbiAgZm9udC1zaXplOiAxNTBweDtcbiAgY29sb3I6ICNmZmY7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxMCU7XG59XG5cbi5uYW1lMiB7XG4gIG1hcmdpbi10b3A6IC0yMHB4O1xuICBmb250LXNpemU6IDE3MHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxOCU7XG5cbn1cblxuXG5AZm9udC1mYWNlIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGZcIik7XG59XG5cbmgyIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICAvKiBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcbiAgc3JjOiB1cmwoYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGYpICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiByZ2IoMTMsIDYyLCA5MikgIWltcG9ydGFudDsgKi9cbn1cblxuaDMge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg0IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDYge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmgxIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG4uY2VudGVyMiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4ubGVmdEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cbi5yaWdodEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcbiAgLnNsaWRlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEzMCU7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbiAgfVxuICAuZG90c0NvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tdG9wOiAtODBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuICBcbiAgLmNlbnRlciB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICAubGVmdEFycm93e1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgLnJpZ2h0QXJyb3d7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICBcbiAgLmxlZnRBcnJvdzJ7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIGxlZnQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG4gIC5yaWdodEFycm93MntcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgcmlnaHQ6IDEycHggO1xuICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICB6LWluZGV4OiAxO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuY2VudGVyMiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMTVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNXB4O1xuICB9XG4gIC5zbGlkZXRleHQyIHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICBtYXJnaW4tbGVmdDogMTElO1xuICAgIC8qIHdpZHRoOiAxMDBweCAhaW1wb3J0YW50OyAqL1xuICB9XG5cbiAgLm5hbWUyMSB7XG4gICAgbWFyZ2luLXRvcDogLTM5MHB4ICFpbXBvcnRhbnQ7XG4gICAgZm9udC1zaXplOiA1MHB4ICFpbXBvcnRhbnQ7XG4gICAgY29sb3I6ICNmZmYgIWltcG9ydGFudDtcbiAgICBmb250LXdlaWdodDogODAwICFpbXBvcnRhbnQ7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50O1xuICAgIG1hcmdpbi1sZWZ0OiA1JSAhaW1wb3J0YW50O1xuICB9XG5cbiAgLm5hbWUyMiB7XG4gICAgbWFyZ2luLXRvcDogMTBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNTBweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDtcbiAgICBtYXJnaW4tbGVmdDogMTUlICFpbXBvcnRhbnQ7XG4gIH1cblxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider1Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider1',
                templateUrl: './imageSlider1.component.html',
                styleUrls: ['./imageSlider1.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "ZAI4":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./app-routing.module */ "vY5A");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app.component */ "Sy1n");
/* harmony import */ var _components_parts_header_header_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/parts/header/header.component */ "yswu");
/* harmony import */ var _components_parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/parts/footer/footer.component */ "PHV/");
/* harmony import */ var _components_home_home_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/home/home.component */ "BuFo");
/* harmony import */ var _components_home_imageSlider_imageSlider_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/home/imageSlider/imageSlider.module */ "p6Jk");
/* harmony import */ var _components_service_imageSlider_imageSlider1_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./components/service/imageSlider/imageSlider1.module */ "5OUU");
/* harmony import */ var _components_service_second_imageSlider_imageSlider2_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/service-second/imageSlider/imageSlider2.module */ "OkGh");
/* harmony import */ var _components_about_imageSlider_imageSlider6_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/about/imageSlider/imageSlider6.module */ "FYpf");
/* harmony import */ var _components_contact_imageSlider_imageSlider7_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./components/contact/imageSlider/imageSlider7.module */ "d4Cz");
/* harmony import */ var _components_digital_marketing_imageSlider_imageSlider4_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./components/digital-marketing/imageSlider/imageSlider4.module */ "Uyn/");
/* harmony import */ var _components_print_media_imageSlider_imageSlider5_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./components/print-media/imageSlider/imageSlider5.module */ "Bp/T");
/* harmony import */ var _components_home_imageSlider3_imageSlider3_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./components/home/imageSlider3/imageSlider3.module */ "7ZaA");
/* harmony import */ var _components_home_imageSlider2_imageSlider2_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./components/home/imageSlider2/imageSlider2.module */ "ek+e");
/* harmony import */ var _components_service_service_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./components/service/service.component */ "eCsK");
/* harmony import */ var _components_service_second_service_second_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./components/service-second/service-second.component */ "pYTw");
/* harmony import */ var _components_digital_marketing_digital_marketing_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./components/digital-marketing/digital-marketing.component */ "LiFY");
/* harmony import */ var _components_print_media_print_media_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./components/print-media/print-media.component */ "IlQg");
/* harmony import */ var _components_about_about_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./components/about/about.component */ "+DhY");
/* harmony import */ var _components_contact_contact_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./components/contact/contact.component */ "G2Gn");


























// ./imageSlider/imageSlider.module
class AppModule {
}
AppModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: AppModule, bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"]] });
AppModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function AppModule_Factory(t) { return new (t || AppModule)(); }, providers: [], imports: [[
            _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClientModule"],
            _angular_router__WEBPACK_IMPORTED_MODULE_4__["RouterModule"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
            _app_routing_module__WEBPACK_IMPORTED_MODULE_5__["AppRoutingModule"],
            _components_home_imageSlider_imageSlider_module__WEBPACK_IMPORTED_MODULE_10__["ImageSliderModule"],
            _components_service_imageSlider_imageSlider1_module__WEBPACK_IMPORTED_MODULE_11__["ImageSlider1Module"],
            _components_service_second_imageSlider_imageSlider2_module__WEBPACK_IMPORTED_MODULE_12__["ImageSlider2Module"],
            _components_home_imageSlider2_imageSlider2_module__WEBPACK_IMPORTED_MODULE_18__["ImageSlidersmallModule"],
            _components_home_imageSlider3_imageSlider3_module__WEBPACK_IMPORTED_MODULE_17__["ImageSlidersmall3Module"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ReactiveFormsModule"],
            _components_digital_marketing_imageSlider_imageSlider4_module__WEBPACK_IMPORTED_MODULE_15__["ImageSlider4Module"],
            _components_print_media_imageSlider_imageSlider5_module__WEBPACK_IMPORTED_MODULE_16__["ImageSlider5Module"],
            _components_about_imageSlider_imageSlider6_module__WEBPACK_IMPORTED_MODULE_13__["ImageSlider6Module"],
            _components_contact_imageSlider_imageSlider7_module__WEBPACK_IMPORTED_MODULE_14__["ImageSlider7Module"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](AppModule, { declarations: [_app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"],
        _components_parts_header_header_component__WEBPACK_IMPORTED_MODULE_7__["HeaderComponent"],
        _components_parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_8__["FooterComponent"],
        _components_home_home_component__WEBPACK_IMPORTED_MODULE_9__["HomeComponent"],
        _components_service_service_component__WEBPACK_IMPORTED_MODULE_19__["ServiceComponent"],
        _components_service_second_service_second_component__WEBPACK_IMPORTED_MODULE_20__["ServiceSecondComponent"],
        _components_digital_marketing_digital_marketing_component__WEBPACK_IMPORTED_MODULE_21__["DigitalMarketingComponent"],
        _components_print_media_print_media_component__WEBPACK_IMPORTED_MODULE_22__["PrintMediaComponent"],
        _components_about_about_component__WEBPACK_IMPORTED_MODULE_23__["AboutComponent"],
        _components_contact_contact_component__WEBPACK_IMPORTED_MODULE_24__["ContactComponent"]], imports: [_angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClientModule"],
        _angular_router__WEBPACK_IMPORTED_MODULE_4__["RouterModule"],
        _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
        _app_routing_module__WEBPACK_IMPORTED_MODULE_5__["AppRoutingModule"],
        _components_home_imageSlider_imageSlider_module__WEBPACK_IMPORTED_MODULE_10__["ImageSliderModule"],
        _components_service_imageSlider_imageSlider1_module__WEBPACK_IMPORTED_MODULE_11__["ImageSlider1Module"],
        _components_service_second_imageSlider_imageSlider2_module__WEBPACK_IMPORTED_MODULE_12__["ImageSlider2Module"],
        _components_home_imageSlider2_imageSlider2_module__WEBPACK_IMPORTED_MODULE_18__["ImageSlidersmallModule"],
        _components_home_imageSlider3_imageSlider3_module__WEBPACK_IMPORTED_MODULE_17__["ImageSlidersmall3Module"],
        _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
        _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ReactiveFormsModule"],
        _components_digital_marketing_imageSlider_imageSlider4_module__WEBPACK_IMPORTED_MODULE_15__["ImageSlider4Module"],
        _components_print_media_imageSlider_imageSlider5_module__WEBPACK_IMPORTED_MODULE_16__["ImageSlider5Module"],
        _components_about_imageSlider_imageSlider6_module__WEBPACK_IMPORTED_MODULE_13__["ImageSlider6Module"],
        _components_contact_imageSlider_imageSlider7_module__WEBPACK_IMPORTED_MODULE_14__["ImageSlider7Module"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](AppModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                declarations: [
                    _app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"],
                    _components_parts_header_header_component__WEBPACK_IMPORTED_MODULE_7__["HeaderComponent"],
                    _components_parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_8__["FooterComponent"],
                    _components_home_home_component__WEBPACK_IMPORTED_MODULE_9__["HomeComponent"],
                    _components_service_service_component__WEBPACK_IMPORTED_MODULE_19__["ServiceComponent"],
                    _components_service_second_service_second_component__WEBPACK_IMPORTED_MODULE_20__["ServiceSecondComponent"],
                    _components_digital_marketing_digital_marketing_component__WEBPACK_IMPORTED_MODULE_21__["DigitalMarketingComponent"],
                    _components_print_media_print_media_component__WEBPACK_IMPORTED_MODULE_22__["PrintMediaComponent"],
                    _components_about_about_component__WEBPACK_IMPORTED_MODULE_23__["AboutComponent"],
                    _components_contact_contact_component__WEBPACK_IMPORTED_MODULE_24__["ContactComponent"]
                ],
                imports: [
                    _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClientModule"],
                    _angular_router__WEBPACK_IMPORTED_MODULE_4__["RouterModule"],
                    _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
                    _app_routing_module__WEBPACK_IMPORTED_MODULE_5__["AppRoutingModule"],
                    _components_home_imageSlider_imageSlider_module__WEBPACK_IMPORTED_MODULE_10__["ImageSliderModule"],
                    _components_service_imageSlider_imageSlider1_module__WEBPACK_IMPORTED_MODULE_11__["ImageSlider1Module"],
                    _components_service_second_imageSlider_imageSlider2_module__WEBPACK_IMPORTED_MODULE_12__["ImageSlider2Module"],
                    _components_home_imageSlider2_imageSlider2_module__WEBPACK_IMPORTED_MODULE_18__["ImageSlidersmallModule"],
                    _components_home_imageSlider3_imageSlider3_module__WEBPACK_IMPORTED_MODULE_17__["ImageSlidersmall3Module"],
                    _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                    _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ReactiveFormsModule"],
                    _components_digital_marketing_imageSlider_imageSlider4_module__WEBPACK_IMPORTED_MODULE_15__["ImageSlider4Module"],
                    _components_print_media_imageSlider_imageSlider5_module__WEBPACK_IMPORTED_MODULE_16__["ImageSlider5Module"],
                    _components_about_imageSlider_imageSlider6_module__WEBPACK_IMPORTED_MODULE_13__["ImageSlider6Module"],
                    _components_contact_imageSlider_imageSlider7_module__WEBPACK_IMPORTED_MODULE_14__["ImageSlider7Module"]
                ],
                providers: [],
                bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_6__["AppComponent"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "cfV7":
/*!*******************************************!*\
  !*** ./src/app/services/email.service.ts ***!
  \*******************************************/
/*! exports provided: EmailService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmailService", function() { return EmailService; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "qCKp");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "kU1M");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "tyNb");






class EmailService {
    // public url2 = "http://127.0.0.1:3001/user";
    constructor(http, router) {
        this.http = http;
        this.router = router;
        // public url = "http://ec2-3-84-99-6.compute-1.amazonaws.com:3001/user";
        this.url = "http://ec2-35-175-186-110.compute-1.amazonaws.com:3001/user";
    }
    sendMail(name, company, projectType, emailid, contact, message) {
        const data = { name: name, company: company, projectType: projectType, emailid: emailid, contact: contact, message: message };
        console.log(data);
        return this.http.post(this.url + '/email', data).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["catchError"])(this.handleError));
    }
    sendMail2(name, projectType, emailid, contact, message) {
        console.log("heelllllloooo");
        const data = { name: name, projectType: projectType, emailid: emailid, contact: contact, message: message };
        console.log(data);
        return this.http.post(this.url + '/email', data).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["catchError"])(this.handleError));
    }
    //Error Showing function
    handleError(error) {
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["throwError"])(error.message);
    }
}
EmailService.ɵfac = function EmailService_Factory(t) { return new (t || EmailService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"])); };
EmailService.ɵprov = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({ token: EmailService, factory: EmailService.ɵfac, providedIn: 'root' });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](EmailService, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"],
        args: [{
                providedIn: 'root'
            }]
    }], function () { return [{ type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"] }]; }, null); })();


/***/ }),

/***/ "crNr":
/*!******************************************************************************************************!*\
  !*** ./src/app/components/print-media/imageSlider/components/imageSlider5/imageSlider5.component.ts ***!
  \******************************************************************************************************/
/*! exports provided: ImageSlider5Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider5Component", function() { return ImageSlider5Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider5Component {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSlider5Component.ɵfac = function ImageSlider5Component_Factory(t) { return new (t || ImageSlider5Component)(); };
ImageSlider5Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider5Component, selectors: [["image-slider5"]], inputs: { slides: "slides" }, decls: 8, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"]], template: function ImageSlider5Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "PRINT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "p", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "MEDIA");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 28%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -580px;\n  font-size: 80px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 10%;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -20px;\n  font-size: 100px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 18%;\n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%]{\n  display: none;\n}\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n  \n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .leftArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  .rightArrow[_ngcontent-%COMP%]{\n    display: none;\n  }\n  \n  .leftArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .rightArrow2[_ngcontent-%COMP%]{\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px ;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 11%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -350px !important;\n    font-size: 50px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 5% !important;\n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 50px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    align-items: center !important;\n    margin-left: 15% !important;\n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9wcmludC1tZWRpYS9pbWFnZVNsaWRlci9jb21wb25lbnRzL2ltYWdlU2xpZGVyNS9pbWFnZVNsaWRlcjUuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0Qiw0QkFBNEI7RUFDNUIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFFBQVE7RUFDUiw2QkFBNkI7RUFDN0IsV0FBVztFQUNYLGVBQWU7RUFDZixXQUFXO0VBQ1gsVUFBVTtFQUNWLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixVQUFVO0VBQ1YsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1osVUFBVTtBQUNaOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGdCQUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZUFBZTtFQUNmLFlBQVk7RUFDWixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGVBQWU7RUFDZixrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixlQUFlO0VBQ2YsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixtQkFBbUI7RUFDbkIsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsaUJBQWlCO0VBQ2pCLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsOEJBQThCO0VBQzlCLGdDQUFnQztFQUNoQyxnQkFBZ0I7RUFDaEIsbUJBQW1CO0VBQ25CLGdCQUFnQjs7QUFFbEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsOENBQThDO0FBQ2hEOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRTtJQUNFLFdBQVc7SUFDWCxZQUFZO0lBQ1osbUJBQW1CO0lBQ25CLHNCQUFzQjtJQUN0QixpQ0FBaUM7RUFDbkM7RUFDQTtJQUNFLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0UsYUFBYTtFQUNmO0VBQ0E7SUFDRSxhQUFhO0VBQ2Y7RUFDQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLDZCQUE2QjtJQUM3QixVQUFVO0lBQ1YsZUFBZTtJQUNmLFdBQVc7SUFDWCxVQUFVO0lBQ1YsZUFBZTtFQUNqQjtFQUNBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFlBQVk7SUFDWixlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCO0VBQ0E7SUFDRSxjQUFjO0lBQ2Qsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixtQkFBbUI7RUFDckI7RUFDQTtJQUNFLFlBQVk7SUFDWixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQiw2QkFBNkI7RUFDL0I7O0VBRUE7SUFDRSw2QkFBNkI7SUFDN0IsMEJBQTBCO0lBQzFCLHNCQUFzQjtJQUN0QiwyQkFBMkI7SUFDM0IsOEJBQThCO0lBQzlCLDBCQUEwQjtFQUM1Qjs7RUFFQTtJQUNFLDJCQUEyQjtJQUMzQiwwQkFBMEI7SUFDMUIsNkJBQTZCO0lBQzdCLHlDQUF5QztJQUN6QywyQ0FBMkM7SUFDM0MsMkJBQTJCO0lBQzNCLDhCQUE4QjtJQUM5QiwyQkFBMkI7RUFDN0I7O0FBRUYiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3ByaW50LW1lZGlhL2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXI1L2ltYWdlU2xpZGVyNS5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgbWFyZ2luLXRvcDogLTUwcHggIWltcG9ydGFudDtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAxMDAlO1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDYwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IDEwNXB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogNDBweDtcbn1cblxuLnNsaWRldGV4dCB7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIG1hcmdpbi1sZWZ0OiAyOCU7XG4gIC8qIG1hcmdpbjogYXV0bzsgKi9cbn1cblxuLmNlbnRlciB7XG4gIGFsaWduLXNlbGY6IGNlbnRlcjtcbn1cblxuLm5hbWUge1xuICBtYXJnaW4tdG9wOiAtNTgwcHg7XG4gIGZvbnQtc2l6ZTogODBweDtcbiAgY29sb3I6ICNmZmY7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxMCU7XG59XG5cbi5uYW1lMiB7XG4gIG1hcmdpbi10b3A6IC0yMHB4O1xuICBmb250LXNpemU6IDEwMHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAxOCU7XG5cbn1cblxuXG5AZm9udC1mYWNlIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGZcIik7XG59XG5cbmgyIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICAvKiBmb250LWZhbWlseTogbW9uc3RlcnJhdDtcbiAgc3JjOiB1cmwoYXNzZXRzL2ZvbnRzL01vbnRzZXJyYXQtQm9sZC50dGYpICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiByZ2IoMTMsIDYyLCA5MikgIWltcG9ydGFudDsgKi9cbn1cblxuaDMge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg0IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNSB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDYge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmgxIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG4uY2VudGVyMiB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4ubGVmdEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cbi5yaWdodEFycm93MntcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpIHtcbiAgLnNsaWRlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEzMCU7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIC8qIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjsgKi9cbiAgfVxuICAuZG90c0NvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tdG9wOiAtODBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuICBcbiAgLmNlbnRlciB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICAubGVmdEFycm93e1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgLnJpZ2h0QXJyb3d7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICBcbiAgLmxlZnRBcnJvdzJ7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIGxlZnQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG4gIC5yaWdodEFycm93MntcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgcmlnaHQ6IDEycHggO1xuICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICB6LWluZGV4OiAxO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuY2VudGVyMiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYWxpZ24tc2VsZjogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMTVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxNXB4O1xuICB9XG4gIC5zbGlkZXRleHQyIHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICBtYXJnaW4tbGVmdDogMTElO1xuICAgIC8qIHdpZHRoOiAxMDBweCAhaW1wb3J0YW50OyAqL1xuICB9XG5cbiAgLm5hbWUyMSB7XG4gICAgbWFyZ2luLXRvcDogLTM1MHB4ICFpbXBvcnRhbnQ7XG4gICAgZm9udC1zaXplOiA1MHB4ICFpbXBvcnRhbnQ7XG4gICAgY29sb3I6ICNmZmYgIWltcG9ydGFudDtcbiAgICBmb250LXdlaWdodDogODAwICFpbXBvcnRhbnQ7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50O1xuICAgIG1hcmdpbi1sZWZ0OiA1JSAhaW1wb3J0YW50O1xuICB9XG5cbiAgLm5hbWUyMiB7XG4gICAgbWFyZ2luLXRvcDogMTBweCAhaW1wb3J0YW50O1xuICAgIGZvbnQtc2l6ZTogNTBweCAhaW1wb3J0YW50O1xuICAgIGNvbG9yOiB0cmFuc3BhcmVudCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweCAhaW1wb3J0YW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDtcbiAgICBtYXJnaW4tbGVmdDogMTUlICFpbXBvcnRhbnQ7XG4gIH1cblxufSJdfQ== */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider5Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider5',
                templateUrl: './imageSlider5.component.html',
                styleUrls: ['./imageSlider5.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "d4Cz":
/*!***********************************************************************!*\
  !*** ./src/app/components/contact/imageSlider/imageSlider7.module.ts ***!
  \***********************************************************************/
/*! exports provided: ImageSlider7Module */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider7Module", function() { return ImageSlider7Module; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider7/imageSlider7.component */ "6XMO");




class ImageSlider7Module {
}
ImageSlider7Module.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlider7Module });
ImageSlider7Module.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlider7Module_Factory(t) { return new (t || ImageSlider7Module)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlider7Module, { declarations: [_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider7Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider7Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlider7Module, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider7Component"]],
                declarations: [_components_imageSlider7_imageSlider7_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider7Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "eCsK":
/*!*********************************************************!*\
  !*** ./src/app/components/service/service.component.ts ***!
  \*********************************************************/
/*! exports provided: ServiceComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ServiceComponent", function() { return ServiceComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./imageSlider/components/imageSlider1/imageSlider1.component */ "VyQX");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");





// import { SlideInterface } from './';
class ServiceComponent {
    constructor() {
        this.slides = [
            { url: '/assets/images/Updated_Images/woman-using-a-laptop-mockup-2023-11-27-04-54-09-utc.jpg', title: 'beach' },
        ];
    }
    ngOnInit() {
    }
}
ServiceComponent.ɵfac = function ServiceComponent_Factory(t) { return new (t || ServiceComponent)(); };
ServiceComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ServiceComponent, selectors: [["app-service"]], decls: 557, vars: 2, consts: [[1, "hide_in_mobile", "about-us", "pb-6"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "graphic_design_service_one"], [1, "about-image-box"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-6", "col-sm-12", "mb-4", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/Updated_Images/2167973.png", "alt", "", 1, "graphic_design_img"], [1, "col-lg-5", "col-sm-12", "mb-4", "mt-3"], [1, "m-0", 2, "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "about-image", "mt-3", "box-shadow", "position-relative"], [1, "about-content"], [1, "border-b", "mb-2", "pb-2", "graphicdesc", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "", 2, "font-size", "30px", "font-family", "'regular' , sans-serif", "color", "black"], [1, "col-lg-2"], ["id", "brandingANDidentity"], [1, "container-fluid", "branding_identity_background", "branding"], [1, "row"], [1, "col-md-1"], [1, "col-md-5"], [2, "margin-top", "10%", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "mt-3", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["src", "assets/images/Updated_Images/4034725.png", "alt", "", 1, "branding_identity_fsection_newimg"], [1, "col-md-6", "hide_in_mobile"], [1, "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 8 - 3SBI - Graphic Design.png", "alt", "", 1, "brand_identity_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/graphic-designer-sketch-design-logo.jpg", "alt", "", 1, "sketch_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 6 - 3SBI - Graphic Design.png", "alt", "", 1, "brand_identity_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 3 - 3SBI - Graphic Design.png", "alt", "", 1, "brand_identity_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 4 - 3SBI - Graphic Design.png", "alt", "", 1, "brand_identity_4_img"], ["id", "marketingANDStrategy"], [1, ""], [1, "col-md-7", "hide_in_mobile"], [1, "d_flex"], [1, "colset"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 4SMS - Graphic Design.png", "alt", "", 1, "marketing_strategy_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 1 - 4SMS - Graphic Design.png", "alt", "", 1, "marketing_strategy_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 43.png", "alt", "", 1, "marketing_strategy_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 45.png", "alt", "", 1, "marketing_strategy_4_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 5 - 4SMS - Graphic Design.png", "alt", "", 1, "marketing_strategy_5_img"], [1, "col-md-5", "marketingdesc"], [1, "", 2, "margin-top", "100px", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 3 - 4SMS - Graphic Design.png", "alt", "", 1, "marketing_strategy_6_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 4 - 4SMS - Graphic Design.png", "alt", "", 1, "marketing_strategy_7_img"], ["id", "packagingDesign"], [1, "container", "branding_identity_background"], [1, "row", "packaging_design"], [1, "col-md-4"], [1, "", 2, "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/8613415.jpg", "alt", "", 1, "packaging_design_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 48.png", "alt", "", 1, "packaging_design_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/8007208.png", "alt", "", 1, "packaging_design_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 5SPD - Graphic Design.png", "alt", "", 1, "packaging_design_4_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 49.png", "alt", "", 1, "packaging_design_5_img"], ["id", "publicationEnvironment"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", "id", "publicationCollateralsID", 1, "center_section"], [1, "container-fluid"], [1, "row", "pub_colla"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-08 102902.png", "alt", "", 1, "publication_collaterals_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 6 - 6SPC - Graphic Design.png", "alt", "", 1, "publication_collaterals_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 6SPC - Graphic Design.png", "alt", "", 1, "publication_collaterals_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/aurora.png", "alt", "", 1, "publication_collaterals_4_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/1234.png", "alt", "", 1, "publication_collaterals_5_img"], [1, "col-md-5", "publicationdesc"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 1 - 6SPC - Graphic Design.png", "alt", "", 1, "publication_collaterals_6_img"], ["id", "environmentalGraphic"], [1, "container-fluid", "branding_identity_background"], [1, "row", "environmental_graphic_part"], [1, "col-md-7", "envir_discr"], [2, "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "col-md-5", "d-flex", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 7SEGD - Graphic Design.png", "alt", "", 1, "environmental_graphic_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 3 - 7SEGD - Graphic Design.png", "alt", "", 1, "environmental_graphic_2_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 4 - 7SEGD - Graphic Design.png", "alt", "", 1, "environmental_graphic_3_img"], ["id", "illustrationID"], [1, "row", "illustration_part"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 3 - 8SI - Graphic Design.png", "alt", "", 1, "illustration_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 4 - 8SI - Graphic Design.png", "alt", "", 1, "illustration_2_img"], [1, "col-md-5", "illustrationdesc"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 1 - 8SI - Graphic Design.png", "alt", "", 1, "illustration_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_4"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_4_mobile"], [1, "", 2, "margin-top", "30px !important"], [1, "container", "mt-4"], [1, "col-lg-3", "col-sm-12", "mb-4", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_1.png", "alt", ""], [1, "m-0", 2, "color", "black", "font-size", "30px", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "box-shadow", "position-relative"], [1, "border-b", "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], [1, "mobilediscription", 2, "font-size", "20px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/2167973.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/demo_2.png", "alt", ""], [1, "", 2, "margin-top", "20px", "color", "black", "font-size", "30px", "font-family", "mermaid"], [1, "mt-3", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], ["loading", "lazy", "src", "assets/images/Updated_Images/4034725.png", "alt", "", 1, ""], [1, "col-md-2", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_3.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_4_img_mobile"], [1, "col-md-3", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_4.png", "alt", ""], [1, "col-md-4", "mobie_marketing_strategy"], [1, "", 2, "margin-top", "70px", "color", "black", "font-size", "30px", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 45.png", "alt", "", 1, ""], [1, "col-md-5", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_5.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_6.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 5SPD - Graphic Design.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/demo_7.png", "alt", ""], [1, "container-fluid", "publication_collaterals_mobile"], ["loading", "lazy", "src", "assets/images/demo_11.png", "alt", ""], [1, "col-md-3"], ["loading", "lazy", "src", "assets/images/Updated_Images/1234.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/demo_10.png", "alt", ""], ["src", "assets/images/demo_8.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 7SEGD - Graphic Design.png", "alt", "", 1, "environmental_graphic_1_img_mobile"], ["loading", "lazy", "src", "assets/images/demo_9.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_12.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/image 4 - 8SI - Graphic Design.png", "alt", "", 1, ""], ["loading", "lazy", "src", "assets/images/demo_13.png", "alt", ""]], template: function ServiceComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider1", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "img", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "GRAPHIC DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "With a 30 years of expertise in creating a brand language for our proud clients, we expand our business to customers looking for creative input for their start-up brands, growing businesses, established industry & personal use. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " Microprint offers a talented design team with an innovative and a fresh perspective for your custom brand needs.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "\u2022 Branding & Visual Identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](26, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "\u2022 Marketing & Advertising");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](30, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, "\u2022 Packaging Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](34, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, "\u2022 Publication collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](38, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, "\u2022 Environmental Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](42, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, "\u2022 Illustrations");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](46, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](48, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](49, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](51, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](53, "p", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](55, "BRANDING & ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](57, "IDENTITY");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](58, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](59, "We believe that a brand should have longevity and reflect the values of a business. Our design team strives to achieve the avatar of your business that get recognition and remain memorable. Our brand development strategy includes anything that visually reflects your brand - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](61, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](62, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](63, "\u2022 Logo Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](64, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](65, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](66, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](67, "\u2022 Brand Guide");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](68, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](69, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](71, "\u2022 Office Stationary");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](72, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](73, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](74, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](75, "\u2022 Business Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](76, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](77, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](78, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](79, "\u2022 Cutlery Branding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](80, "img", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](81, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](82, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](83, "img", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](84, "img", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](85, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](86, "img", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](87, "img", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](88, "img", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](89, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](90, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](91, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](92, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "div", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](94, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](95, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](96, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](97, "img", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](98, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](99, "img", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](100, "img", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](101, "img", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](102, "div", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](103, "p", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](104, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](105, "MARKETING & ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](106, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](107, "STRATEGY");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](108, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](109, "Our Marketing approach follows 4 simple stepsresearch, ideation, design & marketing. Our team has a way to add that hint of emotion, excitement and entertainment that builds an immediate connect with the audience which translates into business values. With marketing on digital platform, we also expand to - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](110, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](111, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](112, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](113, "\u2022 Banners | Posters | Billboards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](114, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](115, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](116, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](117, "\u2022 Magezines & Newspaper Ads.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](118, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](119, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](120, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](121, "\u2022 Social Media Ads.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](122, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](123, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](125, "\u2022 Web Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](126, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](127, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](128, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](129, "\u2022 Infographics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](130, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](131, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](132, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](133, "\u2022 Vehicle Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](134, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](135, "img", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](136, "img", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](137, "div", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](138, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](139, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](141, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](142, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](143, "p", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](144, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](145, "PACKAGING ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](146, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](147, "DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](148, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](149, "When you look for a packaged deal, packaging comes along. The prettier the box, the more it sells! Our dedicated design team understands the market and upcoming trends to help you sketch your ideas into a new invention. Although we are certainly not just limited to customising boxes - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](150, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](151, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](152, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](153, "\u2022 Food & Beverages");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](154, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](156, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](157, "\u2022 Apparel");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](158, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](160, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](161, "\u2022 Stickers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](162, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](163, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](164, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](165, "\u2022 Wrapping Papers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](166, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](167, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](168, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](169, "\u2022 Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](170, "div", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](171, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](172, "img", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](173, "img", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](174, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](175, "img", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](176, "img", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](177, "img", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](178, "div", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](179, "img", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](180, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](181, "div", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](182, "div", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](183, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](184, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](185, "img", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](186, "img", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](187, "img", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](188, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](189, "img", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](190, "img", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](191, "div", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](192, "p", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](193, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](194, "PUBLICATION ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](195, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](196, "COLLATERALS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](197, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](198, "Crafting exceptional printed collaterals that speak the values of your business. We offer an impressive range of quality products which creates a great first impression with your target audience while keeping your on top and raising brand visibility. Some options to begin with - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](199, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](200, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](201, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](202, "\u2022 Books");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](203, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](204, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](205, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](206, "\u2022 E-books");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](207, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](208, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](209, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](210, "\u2022 Brochures");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](211, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](212, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](213, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](214, "\u2022 Catalogs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](215, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](216, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](217, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](218, "\u2022 Menu card");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](219, "img", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](220, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](221, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](222, "div", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](223, "div", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](224, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](225, "p", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](226, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](227, "ENVIRONMENTAL");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](228, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](229, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](230, "GRAPHIC DESIGN");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](231, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](232, "EGD is a form of art that blends with the space to communicate it\u2019s functionality through colors, typography, patterns, materials, images, or themes. Wayfinding plays an integral part in any environment, especially to someone who is new to the surrounding. We professionally design wayfinding sign program that fits into the surrounding environment by effectively balancing visibility & brand identity. We work with the following EGD programs : ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](233, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](234, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](235, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](236, "\u2022 Wallfinding Sign & Placemaking");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](237, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](238, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](239, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](240, "\u2022 Wall Arts & Mural");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](241, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](242, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](243, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](244, "\u2022 3D Art Installation");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](245, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](246, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](247, "img", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](248, "img", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](249, "img", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](250, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](251, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](252, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](253, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](254, "div", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](255, "img", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](256, "img", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](257, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](258, "p", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](259, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](260, "ILLUSTRATIONS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](261, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](262, "Our creative artists have the tendency to bring life to an empty white canvas. We offer custom and creative illustration services of any style to best suit your business or personal needs. Some areas where we excel at illustrations are : ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](263, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](264, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](265, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](266, "\u2022 Murals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](267, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](268, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](269, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](270, "\u2022 Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](271, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](272, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](273, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](274, "\u2022 Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](275, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](276, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](277, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](278, "\u2022 Wallpapers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](279, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](280, "li", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](281, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](282, "\u2022 Book Covers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](283, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](284, "img", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](285, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](286, "img", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](287, "section", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](288, "div", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](289, "image-slider1", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](290, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](291, "img", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](292, "div", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](293, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](294, "div", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](295, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](296, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](297, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](298, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](299, "img", 87);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](300, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](301, "p", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](302, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](303, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](304, "div", 89);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](305, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](306, "p", 90);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](307, "With a 30 years of expertise in creating a brand language for our proud clients, we expand our business to customers looking for creative input for their start-up brands, growing businesses, established industry & personal use. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](308, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](309, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](310, " Microprint offers a talented design team with an innovative and a fresh perspective for your custom brand needs.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](311, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](312, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](313, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](314, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](315, "\u2022 Branding & Visual Identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](316, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](317, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](318, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](319, "\u2022 Marketing & Advertising");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](320, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](321, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](322, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](323, "\u2022 Packaging Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](324, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](325, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](326, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](327, "\u2022 Publication collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](328, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](329, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](330, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](331, "\u2022 Environmental Graphics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](332, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](333, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](334, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](335, "\u2022 Illustrations");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](336, "img", 92);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](337, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](338, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](339, "img", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](340, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](341, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](342, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](343, "img", 93);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](344, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](345, "p", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](346, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](347, "Branding & ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](348, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](349, "Identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](350, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](351, "We believe that a brand should have longevity and reflect the values of a business. Our design team strives to achieve the avatar of your business that get recognition and remain memorable. Our brand development strategy includes anything that visually reflects your brand - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](352, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](353, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](354, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](355, "\u2022 Logo Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](356, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](357, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](358, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](359, "\u2022 Brand Guide");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](360, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](361, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](362, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](363, "\u2022 Office Stationary");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](364, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](365, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](366, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](367, "\u2022 Business Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](368, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](369, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](370, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](371, "\u2022 Cutlery Branding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](372, "img", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](373, "div", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](374, "img", 98);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](375, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](376, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](377, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](378, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](379, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](380, "img", 101);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](381, "div", 102);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](382, "h1", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](383, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](384, "Marketing & ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](385, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](386, "Stratagy");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](387, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](388, "Our Marketing approach follows 4 simple stepsresearch, ideation, design & marketing. Our team has a way to add that hint of emotion, excitement and entertainment that builds an immediate connect with the audience which translates into business values. With marketing on digital platform, we also expand to - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](389, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](390, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](391, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](392, "\u2022 Banners | Posters | Billboards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](393, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](394, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](395, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](396, "\u2022 Magezines & Newspaper Ads.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](397, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](398, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](399, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](400, "\u2022 Social Media Ads.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](401, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](402, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](403, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](404, "\u2022 Web Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](405, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](406, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](407, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](408, "\u2022 Infographics");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](409, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](410, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](411, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](412, "\u2022 Vehicle Decals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](413, "img", 104);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](414, "div", 105);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](415, "img", 106);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](416, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](417, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](418, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](419, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](420, "div", 105);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](421, "img", 107);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](422, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](423, "h1", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](424, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](425, "Packaging ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](426, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](427, "Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](428, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](429, "When you look for a packaged deal, packaging comes along. The prettier the box, the more it sells! Our dedicated design team understands the market and upcoming trends to help you sketch your ideas into a new invention. Although we are certainly not just limited to customising boxes - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](430, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](431, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](432, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](433, "\u2022 Food & Beverages");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](434, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](435, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](436, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](437, "\u2022 Apparel");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](438, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](439, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](440, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](441, "\u2022 Stickers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](442, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](443, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](444, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](445, "\u2022 Wrapping Papers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](446, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](447, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](448, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](449, "\u2022 Textile");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](450, "img", 108);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](451, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](452, "img", 109);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](453, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](454, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](455, "div", 110);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](456, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](457, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](458, "img", 111);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](459, "div", 112);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](460, "h1", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](461, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](462, "Publication Collaterals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](463, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](464, "Crafting exceptional printed collaterals that speak the values of your business. We offer an impressive range of quality products which creates a great first impression with your target audience while keeping your on top and raising brand visibility. Some options to begin with - ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](465, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](466, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](467, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](468, "\u2022 Books");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](469, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](470, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](471, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](472, "\u2022 E-books");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](473, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](474, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](475, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](476, "\u2022 Brochures");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](477, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](478, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](479, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](480, "\u2022 Catalogs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](481, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](482, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](483, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](484, "\u2022 Menu card");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](485, "img", 113);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](486, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](487, "img", 114);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](488, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](489, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](490, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](491, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](492, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](493, "img", 115);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](494, "div", 112);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](495, "h1", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](496, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](497, "Environmental ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](498, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](499, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](500, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](501, "EGD is a form of art that blends with the space to communicate it\u2019s functionality through colors, typography, patterns, materials, images, or themes. Wayfinding plays an integral part in any environment, especially to someone who is new to the surrounding. We professionally design wayfinding sign program that fits into the surrounding environment by effectively balancing visibility & brand identity. We work with the following EGD programs : ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](502, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](503, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](504, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](505, "\u2022 Wallfinding Sign & Placemaking");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](506, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](507, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](508, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](509, "\u2022 Wall Arts & Mural");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](510, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](511, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](512, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](513, "\u2022 3D Art Installation");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](514, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](515, "img", 116);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](516, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](517, "img", 117);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](518, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](519, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](520, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](521, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](522, "div", 100);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](523, "img", 118);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](524, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](525, "h1", 103);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](526, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](527, "ILLUSTRATIONS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](528, "p", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](529, "Our creative artists have the tendency to bring life to an empty white canvas. We offer custom and creative illustration services of any style to best suit your business or personal needs. Some areas where we excel at illustrations are : ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](530, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](531, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](532, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](533, "\u2022 Murals");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](534, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](535, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](536, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](537, "\u2022 Posters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](538, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](539, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](540, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](541, "\u2022 Greeting Cards");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](542, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](543, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](544, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](545, "\u2022 Wallpapers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](546, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](547, "li", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](548, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](549, "\u2022 Book Covers");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](550, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](551, "img", 119);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](552, "div", 105);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](553, "img", 120);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](554, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](555, "img", 99);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](556, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](287);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__["HeaderComponent"], _imageSlider_components_imageSlider1_imageSlider1_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider1Component"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 400px;\r\n    \r\n    \r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%] {\r\n        width: 100%;\r\n        height: 500px;\r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.graphic_design_img[_ngcontent-%COMP%] {\r\n    width: 70% !important;\r\n    margin-left: 100px;\r\n}\r\n\r\n.branding_identity_fsection_newimg[_ngcontent-%COMP%] {\r\n    width: 30%;\r\n    height: 30%;\r\n    margin-left: 45%;\r\n    margin-top: -17%;\r\n}\r\n\r\n@media (min-width: 600px) {\r\n    .branding_identity_fsection_newimg[_ngcontent-%COMP%] {\r\n        width: 30%;\r\n        height: 30%;\r\n        margin-left: 45%;\r\n        margin-top: -24%;\r\n    }\r\n}\r\n\r\n.brand_identity_1_img[_ngcontent-%COMP%] {\r\n    width: 30%;\r\n    height: 30%;\r\n    margin-top: 18%;\r\n}\r\n\r\n.sketch_img[_ngcontent-%COMP%] {\r\n    width: 60%;\r\n    height: 60%;\r\n    padding-right: 10% !important;\r\n    margin-top: 8%;\r\n}\r\n\r\n.brand_identity_2_img[_ngcontent-%COMP%] {\r\n    width: 30%;\r\n    height: 30%;\r\n    padding: 5%;\r\n    margin-top: 5%;\r\n}\r\n\r\n.brand_identity_3_img[_ngcontent-%COMP%] {\r\n    width: 35%;\r\n    height: 35%;\r\n    padding: 5%;\r\n    margin-top: 5%;\r\n}\r\n\r\n.brand_identity_4_img[_ngcontent-%COMP%] {\r\n    width: 30%;\r\n    height: 30%;\r\n    padding: 5%;\r\n}\r\n\r\n.colset[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\n\r\n.marketing_strategy_1_img[_ngcontent-%COMP%] {\r\n    width: 25%;\r\n    height: 25%;\r\n    margin-top: 4% !important;\r\n    margin-left: 3%;\r\n}\r\n\r\n.marketing_strategy_2_img[_ngcontent-%COMP%] {\r\n    width: 15%;\r\n    height: 15%;\r\n    margin-top: 6%;\r\n    margin-left: 3%;\r\n}\r\n\r\n.marketing_strategy_3_img[_ngcontent-%COMP%] {\r\n    width: 50%;\r\n    height: 50%;\r\n    margin-left: 30% !important;\r\n    margin-top: -35%;\r\n}\r\n\r\n.marketing_strategy_4_img[_ngcontent-%COMP%] {\r\n    width: 70%;\r\n    height: 70%;\r\n    margin-left: 15% !important;\r\n}\r\n\r\n.marketing_strategy_5_img[_ngcontent-%COMP%] {\r\n    width: 15%;\r\n    height: 15%;\r\n    \r\n    margin-left: 80%;\r\n    margin-top: -100%;\r\n}\r\n\r\n.marketing_strategy_6_img[_ngcontent-%COMP%] {\r\n    width: 35%;\r\n    height: 35%;\r\n    margin-left: 20%;\r\n    margin-top: -10%;\r\n}\r\n\r\n.marketing_strategy_7_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 40%;\r\n    margin-left: 55%;\r\n    margin-top: -50%;\r\n}\r\n\r\n.packaging_design[_ngcontent-%COMP%] {\r\n    padding-top: 4%;\r\n    padding-bottom: 1%;\r\n}\r\n\r\n.packaging_design_1_img[_ngcontent-%COMP%] {\r\n    width: 50%;\r\n    height: 50%;\r\n    padding: 1%;\r\n}\r\n\r\n.packaging_design_2_img[_ngcontent-%COMP%] {\r\n    width: 40% !important;\r\n    height: 50% !important;\r\n    margin-left: 4%;\r\n    margin-top: -4%;\r\n    padding: 1%;\r\n}\r\n\r\n.packaging_design_3_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 40%;\r\n    margin-left: -37%;\r\n    padding: 3%;\r\n    margin-top: -6%;\r\n}\r\n\r\n@media (min-width:600px) {\r\n    .packaging_design_3_img[_ngcontent-%COMP%] {\r\n        width: 40%;\r\n        height: 40%;\r\n        margin-left: -37%;\r\n        padding: 3%;\r\n        margin-top: -2%;\r\n    }\r\n}\r\n\r\n.packaging_design_4_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 40%;\r\n    padding: 3%;\r\n    margin-left: 8%;\r\n    margin-top: -6%;\r\n}\r\n\r\n.packaging_design_5_img[_ngcontent-%COMP%] {\r\n    width: 35%;\r\n    height: 35%;\r\n    padding: 3%;\r\n    margin-left: 8%;\r\n    margin-top: -6%;\r\n    margin-bottom: 3%;\r\n}\r\n\r\n.pub_colla[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    margin-left: 3%;\r\n}\r\n\r\n.publication_collaterals_1_img[_ngcontent-%COMP%] {\r\n    width: 50%;\r\n    height: 90%;\r\n}\r\n\r\n.publication_collaterals_2_img[_ngcontent-%COMP%] {\r\n    width: 20%;\r\n    height: 52%;\r\n    margin-left: 3%;\r\n}\r\n\r\n.publication_collaterals_3_img[_ngcontent-%COMP%] {\r\n    width: 18%;\r\n    height: 52%;\r\n    margin-left: 3%;\r\n}\r\n\r\n.publication_collaterals_4_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 90%;\r\n}\r\n\r\n.publication_collaterals_5_img[_ngcontent-%COMP%] {\r\n    width: 50%;\r\n    height: 110%;\r\n    margin-top: -10%;\r\n    margin-left: 10%;\r\n}\r\n\r\n.publication_collaterals_6_img[_ngcontent-%COMP%] {\r\n    width: 35%;\r\n    height: 35%;\r\n    margin-left: 50%;\r\n    margin-top: -25%;\r\n}\r\n\r\n@media (min-width:600px) {\r\n    .publication_collaterals_6_img[_ngcontent-%COMP%] {\r\n        width: 35%;\r\n        height: 35%;\r\n        margin-left: 50%;\r\n        margin-top: -30%;\r\n    }\r\n}\r\n\r\n.environmental_graphic_part[_ngcontent-%COMP%] {\r\n    margin-top: 5%;\r\n    margin-bottom: 1%;\r\n}\r\n\r\n.envir_discr[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    margin-left: 10%;\r\n}\r\n\r\n.environmental_graphic_1_img[_ngcontent-%COMP%] {\r\n    width: 50%;\r\n    height: 90%;\r\n}\r\n\r\n\r\n\r\n.environmental_graphic_2_img[_ngcontent-%COMP%] {\r\n    width: 30%;\r\n    height: 90%;\r\n}\r\n\r\n.environmental_graphic_3_img[_ngcontent-%COMP%] {\r\n    margin-top: 50% !important;\r\n    width: 25%;\r\n    height: 41%;\r\n}\r\n\r\n.illustration_1_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 80%;\r\n}\r\n\r\n.illustration_2_img[_ngcontent-%COMP%] {\r\n    width: 40%;\r\n    height: 80%;\r\n    margin-left: 3%;\r\n}\r\n\r\n.illustration_3_img[_ngcontent-%COMP%] {\r\n    width: 35%;\r\n    height: 35%;\r\n    margin-left: 40%;\r\n    margin-top: -20%;\r\n}\r\n\r\n@media (min-width:600px) {\r\n    .illustration_3_img[_ngcontent-%COMP%] {\r\n        width: 35%;\r\n        height: 35%;\r\n        margin-left: 50%;\r\n        margin-top: -30%;\r\n    }\r\n}\r\n\r\n.illustration_part[_ngcontent-%COMP%] {\r\n    margin-top: 5%;\r\n    margin-left: 3%;\r\n    margin-bottom: 4%;\r\n}\r\n\r\n\r\n\r\n.center_section[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n}\r\n\r\n.center_section_4[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    margin-top: -12%;\r\n}\r\n\r\n.center_section_4_mobile[_ngcontent-%COMP%] {\r\n    margin-top: 74%;\r\n    \r\n}\r\n\r\n.center_section_4_img_mobile[_ngcontent-%COMP%] {\r\n    margin-top: 3%;\r\n    \r\n}\r\n\r\n.graphicdesc[_ngcontent-%COMP%] {\r\n    padding-right: 10%;\r\n}\r\n\r\n.marketingdesc[_ngcontent-%COMP%] {\r\n    padding-right: 5%;\r\n}\r\n\r\n.publicationdesc[_ngcontent-%COMP%] {\r\n    padding-right: 5%;\r\n    padding-left: 2%;\r\n}\r\n\r\n.illustrationdesc[_ngcontent-%COMP%] {\r\n    padding-right: 5%;\r\n    \r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zZXJ2aWNlL3NlcnZpY2UuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUtBO0lBQ0ksV0FBVztJQUNYLGFBQWE7SUFDYix1QkFBdUI7SUFDdkIsbUJBQW1CO0FBQ3ZCOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFHQTtJQUNJLHFCQUFxQjtJQUNyQixrQkFBa0I7QUFDdEI7O0FBR0E7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGdCQUFnQjtJQUNoQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSTtRQUNJLFVBQVU7UUFDVixXQUFXO1FBQ1gsZ0JBQWdCO1FBQ2hCLGdCQUFnQjtJQUNwQjtBQUNKOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxlQUFlO0FBQ25COztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCw2QkFBNkI7SUFDN0IsY0FBYztBQUNsQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsV0FBVztJQUNYLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLFdBQVc7SUFDWCxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxhQUFhO0lBQ2Isc0JBQXNCO0FBQzFCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCx5QkFBeUI7SUFDekIsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsY0FBYztJQUNkLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLDJCQUEyQjtJQUMzQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLDJCQUEyQjtBQUMvQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1g7b0JBQ2dCO0lBQ2hCLGdCQUFnQjtJQUNoQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGdCQUFnQjtJQUNoQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGdCQUFnQjtJQUNoQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxlQUFlO0lBQ2Ysa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxxQkFBcUI7SUFDckIsc0JBQXNCO0lBQ3RCLGVBQWU7SUFDZixlQUFlO0lBQ2YsV0FBVztBQUNmOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxpQkFBaUI7SUFDakIsV0FBVztJQUNYLGVBQWU7QUFDbkI7O0FBRUE7SUFDSTtRQUNJLFVBQVU7UUFDVixXQUFXO1FBQ1gsaUJBQWlCO1FBQ2pCLFdBQVc7UUFDWCxlQUFlO0lBQ25CO0FBQ0o7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLFdBQVc7SUFDWCxlQUFlO0lBQ2YsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsV0FBVztJQUNYLGVBQWU7SUFDZixlQUFlO0lBQ2YsaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksY0FBYztJQUNkLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxlQUFlO0FBQ25COztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxlQUFlO0FBQ25COztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFVBQVU7SUFDVixZQUFZO0lBQ1osZ0JBQWdCO0lBQ2hCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJO1FBQ0ksVUFBVTtRQUNWLFdBQVc7UUFDWCxnQkFBZ0I7UUFDaEIsZ0JBQWdCO0lBQ3BCO0FBQ0o7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0FBQ2Y7O0FBRUE7OztHQUdHOztBQUVIO0lBQ0ksVUFBVTtJQUNWLFdBQVc7QUFDZjs7QUFFQTtJQUNJLDBCQUEwQjtJQUMxQixVQUFVO0lBQ1YsV0FBVztBQUNmOztBQUdBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJO1FBQ0ksVUFBVTtRQUNWLFdBQVc7UUFDWCxnQkFBZ0I7UUFDaEIsZ0JBQWdCO0lBQ3BCO0FBQ0o7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsZUFBZTtJQUNmLGlCQUFpQjtBQUNyQjs7QUFHQTs7R0FFRzs7QUFHSDtJQUNJLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxnQkFBZ0I7QUFDcEI7O0FBSUE7SUFDSSxlQUFlO0lBQ2YsNEJBQTRCO0FBQ2hDOztBQUVBO0lBQ0ksY0FBYztJQUNkLHFDQUFxQztBQUN6Qzs7QUFJQTtJQUNJLGtCQUFrQjtBQUN0Qjs7QUFHQTtJQUNJLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLGlCQUFpQjtJQUNqQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxpQkFBaUI7SUFDakIsc0JBQXNCO0FBQzFCIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9zZXJ2aWNlL3NlcnZpY2UuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNDVMSUdIVC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE3NUJPTEQuVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbWVkaXVtcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE2NU1FRElVTS5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdyZWd1bGFyJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTU1UkVHVUxBUi5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZXJtYWlkJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L01lcm1haWQxMDAxLnR0ZlwiKTtcclxufVxyXG5cclxuLnRvcF9zZXJ2aWNlX2ZvbnRtZWRpdW0ge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG59XHJcblxyXG5cclxucCB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcbmgyIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMyB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDQge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg1IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNiB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDEge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcblxyXG5cclxuXHJcbi5ob21lX2Nhcm91c2VsIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiA0MDBweDtcclxuICAgIC8qIG1hcmdpbi10b3A6IC00NXB4OyAqL1xyXG4gICAgLyogbWFyZ2luOiAwIGF1dG8gKi9cclxufVxyXG5cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KSB7XHJcbiAgICAuaG9tZV9jYXJvdXNlbCB7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgaGVpZ2h0OiA1MDBweDtcclxuICAgICAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgICAgICAvKiBtYXJnaW46IDAgYXV0byAqL1xyXG4gICAgfVxyXG59XHJcblxyXG5cclxuLmdyYXBoaWNfZGVzaWduX2ltZyB7XHJcbiAgICB3aWR0aDogNzAlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXJnaW4tbGVmdDogMTAwcHg7XHJcbn1cclxuXHJcblxyXG4uYnJhbmRpbmdfaWRlbnRpdHlfZnNlY3Rpb25fbmV3aW1nIHtcclxuICAgIHdpZHRoOiAzMCU7XHJcbiAgICBoZWlnaHQ6IDMwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiA0NSU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTclO1xyXG59XHJcblxyXG5AbWVkaWEgKG1pbi13aWR0aDogNjAwcHgpIHtcclxuICAgIC5icmFuZGluZ19pZGVudGl0eV9mc2VjdGlvbl9uZXdpbWcge1xyXG4gICAgICAgIHdpZHRoOiAzMCU7XHJcbiAgICAgICAgaGVpZ2h0OiAzMCU7XHJcbiAgICAgICAgbWFyZ2luLWxlZnQ6IDQ1JTtcclxuICAgICAgICBtYXJnaW4tdG9wOiAtMjQlO1xyXG4gICAgfVxyXG59XHJcblxyXG4uYnJhbmRfaWRlbnRpdHlfMV9pbWcge1xyXG4gICAgd2lkdGg6IDMwJTtcclxuICAgIGhlaWdodDogMzAlO1xyXG4gICAgbWFyZ2luLXRvcDogMTglO1xyXG59XHJcblxyXG4uc2tldGNoX2ltZyB7XHJcbiAgICB3aWR0aDogNjAlO1xyXG4gICAgaGVpZ2h0OiA2MCU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMCUgIWltcG9ydGFudDtcclxuICAgIG1hcmdpbi10b3A6IDglO1xyXG59XHJcblxyXG4uYnJhbmRfaWRlbnRpdHlfMl9pbWcge1xyXG4gICAgd2lkdGg6IDMwJTtcclxuICAgIGhlaWdodDogMzAlO1xyXG4gICAgcGFkZGluZzogNSU7XHJcbiAgICBtYXJnaW4tdG9wOiA1JTtcclxufVxyXG5cclxuLmJyYW5kX2lkZW50aXR5XzNfaW1nIHtcclxuICAgIHdpZHRoOiAzNSU7XHJcbiAgICBoZWlnaHQ6IDM1JTtcclxuICAgIHBhZGRpbmc6IDUlO1xyXG4gICAgbWFyZ2luLXRvcDogNSU7XHJcbn1cclxuXHJcbi5icmFuZF9pZGVudGl0eV80X2ltZyB7XHJcbiAgICB3aWR0aDogMzAlO1xyXG4gICAgaGVpZ2h0OiAzMCU7XHJcbiAgICBwYWRkaW5nOiA1JTtcclxufVxyXG5cclxuLmNvbHNldCB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxufVxyXG5cclxuLm1hcmtldGluZ19zdHJhdGVneV8xX2ltZyB7XHJcbiAgICB3aWR0aDogMjUlO1xyXG4gICAgaGVpZ2h0OiAyNSU7XHJcbiAgICBtYXJnaW4tdG9wOiA0JSAhaW1wb3J0YW50O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDMlO1xyXG59XHJcblxyXG4ubWFya2V0aW5nX3N0cmF0ZWd5XzJfaW1nIHtcclxuICAgIHdpZHRoOiAxNSU7XHJcbiAgICBoZWlnaHQ6IDE1JTtcclxuICAgIG1hcmdpbi10b3A6IDYlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDMlO1xyXG59XHJcblxyXG4ubWFya2V0aW5nX3N0cmF0ZWd5XzNfaW1nIHtcclxuICAgIHdpZHRoOiA1MCU7XHJcbiAgICBoZWlnaHQ6IDUwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAzMCUgIWltcG9ydGFudDtcclxuICAgIG1hcmdpbi10b3A6IC0zNSU7XHJcbn1cclxuXHJcbi5tYXJrZXRpbmdfc3RyYXRlZ3lfNF9pbWcge1xyXG4gICAgd2lkdGg6IDcwJTtcclxuICAgIGhlaWdodDogNzAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDE1JSAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4ubWFya2V0aW5nX3N0cmF0ZWd5XzVfaW1nIHtcclxuICAgIHdpZHRoOiAxNSU7XHJcbiAgICBoZWlnaHQ6IDE1JTtcclxuICAgIC8qIHdpZHRoOiAxNzBweDtcclxuICAgIGhlaWdodDogMjUycHg7ICovXHJcbiAgICBtYXJnaW4tbGVmdDogODAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTEwMCU7XHJcbn1cclxuXHJcbi5tYXJrZXRpbmdfc3RyYXRlZ3lfNl9pbWcge1xyXG4gICAgd2lkdGg6IDM1JTtcclxuICAgIGhlaWdodDogMzUlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDIwJTtcclxuICAgIG1hcmdpbi10b3A6IC0xMCU7XHJcbn1cclxuXHJcbi5tYXJrZXRpbmdfc3RyYXRlZ3lfN19pbWcge1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDU1JTtcclxuICAgIG1hcmdpbi10b3A6IC01MCU7XHJcbn1cclxuXHJcbi5wYWNrYWdpbmdfZGVzaWduIHtcclxuICAgIHBhZGRpbmctdG9wOiA0JTtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxJTtcclxufVxyXG5cclxuLnBhY2thZ2luZ19kZXNpZ25fMV9pbWcge1xyXG4gICAgd2lkdGg6IDUwJTtcclxuICAgIGhlaWdodDogNTAlO1xyXG4gICAgcGFkZGluZzogMSU7XHJcbn1cclxuXHJcbi5wYWNrYWdpbmdfZGVzaWduXzJfaW1nIHtcclxuICAgIHdpZHRoOiA0MCUgIWltcG9ydGFudDtcclxuICAgIGhlaWdodDogNTAlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXJnaW4tbGVmdDogNCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtNCU7XHJcbiAgICBwYWRkaW5nOiAxJTtcclxufVxyXG5cclxuLnBhY2thZ2luZ19kZXNpZ25fM19pbWcge1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IC0zNyU7XHJcbiAgICBwYWRkaW5nOiAzJTtcclxuICAgIG1hcmdpbi10b3A6IC02JTtcclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6NjAwcHgpIHtcclxuICAgIC5wYWNrYWdpbmdfZGVzaWduXzNfaW1nIHtcclxuICAgICAgICB3aWR0aDogNDAlO1xyXG4gICAgICAgIGhlaWdodDogNDAlO1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtMzclO1xyXG4gICAgICAgIHBhZGRpbmc6IDMlO1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC0yJTtcclxuICAgIH1cclxufVxyXG5cclxuLnBhY2thZ2luZ19kZXNpZ25fNF9pbWcge1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG4gICAgcGFkZGluZzogMyU7XHJcbiAgICBtYXJnaW4tbGVmdDogOCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtNiU7XHJcbn1cclxuXHJcbi5wYWNrYWdpbmdfZGVzaWduXzVfaW1nIHtcclxuICAgIHdpZHRoOiAzNSU7XHJcbiAgICBoZWlnaHQ6IDM1JTtcclxuICAgIHBhZGRpbmc6IDMlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDglO1xyXG4gICAgbWFyZ2luLXRvcDogLTYlO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMyU7XHJcbn1cclxuXHJcbi5wdWJfY29sbGEge1xyXG4gICAgbWFyZ2luLXRvcDogMyU7XHJcbiAgICBtYXJnaW4tbGVmdDogMyU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc18xX2ltZyB7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiA5MCU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc18yX2ltZyB7XHJcbiAgICB3aWR0aDogMjAlO1xyXG4gICAgaGVpZ2h0OiA1MiU7XHJcbiAgICBtYXJnaW4tbGVmdDogMyU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc18zX2ltZyB7XHJcbiAgICB3aWR0aDogMTglO1xyXG4gICAgaGVpZ2h0OiA1MiU7XHJcbiAgICBtYXJnaW4tbGVmdDogMyU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc180X2ltZyB7XHJcbiAgICB3aWR0aDogNDAlO1xyXG4gICAgaGVpZ2h0OiA5MCU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc181X2ltZyB7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiAxMTAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTEwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAxMCU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc182X2ltZyB7XHJcbiAgICB3aWR0aDogMzUlO1xyXG4gICAgaGVpZ2h0OiAzNSU7XHJcbiAgICBtYXJnaW4tbGVmdDogNTAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTI1JTtcclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6NjAwcHgpIHtcclxuICAgIC5wdWJsaWNhdGlvbl9jb2xsYXRlcmFsc182X2ltZyB7XHJcbiAgICAgICAgd2lkdGg6IDM1JTtcclxuICAgICAgICBoZWlnaHQ6IDM1JTtcclxuICAgICAgICBtYXJnaW4tbGVmdDogNTAlO1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC0zMCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi5lbnZpcm9ubWVudGFsX2dyYXBoaWNfcGFydCB7XHJcbiAgICBtYXJnaW4tdG9wOiA1JTtcclxuICAgIG1hcmdpbi1ib3R0b206IDElO1xyXG59XHJcblxyXG4uZW52aXJfZGlzY3Ige1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAxMCU7XHJcbn1cclxuXHJcbi5lbnZpcm9ubWVudGFsX2dyYXBoaWNfMV9pbWcge1xyXG4gICAgd2lkdGg6IDUwJTtcclxuICAgIGhlaWdodDogOTAlO1xyXG59XHJcblxyXG4vKiAuZW52aXJvbm1lbnRhbF9ncmFwaGljXzFfaW1nX21vYmlsZSB7XHJcbiAgICB3aWR0aDogMjUlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbn0gKi9cclxuXHJcbi5lbnZpcm9ubWVudGFsX2dyYXBoaWNfMl9pbWcge1xyXG4gICAgd2lkdGg6IDMwJTtcclxuICAgIGhlaWdodDogOTAlO1xyXG59XHJcblxyXG4uZW52aXJvbm1lbnRhbF9ncmFwaGljXzNfaW1nIHtcclxuICAgIG1hcmdpbi10b3A6IDUwJSAhaW1wb3J0YW50O1xyXG4gICAgd2lkdGg6IDI1JTtcclxuICAgIGhlaWdodDogNDElO1xyXG59XHJcblxyXG5cclxuLmlsbHVzdHJhdGlvbl8xX2ltZyB7XHJcbiAgICB3aWR0aDogNDAlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbn1cclxuXHJcbi5pbGx1c3RyYXRpb25fMl9pbWcge1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIGhlaWdodDogODAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDMlO1xyXG59XHJcblxyXG4uaWxsdXN0cmF0aW9uXzNfaW1nIHtcclxuICAgIHdpZHRoOiAzNSU7XHJcbiAgICBoZWlnaHQ6IDM1JTtcclxuICAgIG1hcmdpbi1sZWZ0OiA0MCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMjAlO1xyXG59XHJcblxyXG5AbWVkaWEgKG1pbi13aWR0aDo2MDBweCkge1xyXG4gICAgLmlsbHVzdHJhdGlvbl8zX2ltZyB7XHJcbiAgICAgICAgd2lkdGg6IDM1JTtcclxuICAgICAgICBoZWlnaHQ6IDM1JTtcclxuICAgICAgICBtYXJnaW4tbGVmdDogNTAlO1xyXG4gICAgICAgIG1hcmdpbi10b3A6IC0zMCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi5pbGx1c3RyYXRpb25fcGFydCB7XHJcbiAgICBtYXJnaW4tdG9wOiA1JTtcclxuICAgIG1hcmdpbi1sZWZ0OiAzJTtcclxuICAgIG1hcmdpbi1ib3R0b206IDQlO1xyXG59XHJcblxyXG5cclxuLyogLnB1YmxpY2F0aW9uX2NvbGxhdGVyYWxzX21vYmlsZXtcclxuICAgIG1hcmdpbi10b3A6IDE1JTtcclxufSAqL1xyXG5cclxuXHJcbi5jZW50ZXJfc2VjdGlvbiB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uXzQge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTIlO1xyXG59XHJcblxyXG5cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl80X21vYmlsZSB7XHJcbiAgICBtYXJnaW4tdG9wOiA3NCU7XHJcbiAgICAvKiBoZWlnaHQ6IDE1JSAhaW1wb3J0YW50OyAqL1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fNF9pbWdfbW9iaWxlIHtcclxuICAgIG1hcmdpbi10b3A6IDMlO1xyXG4gICAgLyogcGFkZGluZy1ib3R0b206IC0zNSUgIWltcG9ydGFudDsgKi9cclxufVxyXG5cclxuXHJcblxyXG4uZ3JhcGhpY2Rlc2Mge1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlO1xyXG59XHJcblxyXG5cclxuLm1hcmtldGluZ2Rlc2Mge1xyXG4gICAgcGFkZGluZy1yaWdodDogNSU7XHJcbn1cclxuXHJcbi5wdWJsaWNhdGlvbmRlc2Mge1xyXG4gICAgcGFkZGluZy1yaWdodDogNSU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDIlO1xyXG59XHJcblxyXG4uaWxsdXN0cmF0aW9uZGVzYyB7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1JTtcclxuICAgIC8qIHBhZGRpbmctbGVmdDogMiU7ICovXHJcbn0iXX0= */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ServiceComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-service',
                templateUrl: './service.component.html',
                styleUrls: ['./service.component.css']
            }]
    }], function () { return []; }, null); })();


/***/ }),

/***/ "ek+e":
/*!*********************************************************************!*\
  !*** ./src/app/components/home/imageSlider2/imageSlider2.module.ts ***!
  \*********************************************************************/
/*! exports provided: ImageSlidersmallModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlidersmallModule", function() { return ImageSlidersmallModule; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider2/imageSlider2.component */ "QrRD");




class ImageSlidersmallModule {
}
ImageSlidersmallModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSlidersmallModule });
ImageSlidersmallModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSlidersmallModule_Factory(t) { return new (t || ImageSlidersmallModule)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSlidersmallModule, { declarations: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSlidersmallModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]],
                declarations: [_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "esJi":
/*!************************************************************************************************!*\
  !*** ./src/app/components/home/imageSlider3/components/imageSlider3/imageSlider3.component.ts ***!
  \************************************************************************************************/
/*! exports provided: ImageSlider3Component */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSlider3Component", function() { return ImageSlider3Component; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



function ImageSlider3Component_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider3Component_div_8_Template_div_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4); const slideIndex_r2 = ctx.index; const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](); return ctx_r3.goToSlide(slideIndex_r2); });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " \u25CF ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} }
const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSlider3Component {
    constructor() {
        this.slides3 = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides3.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides3.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides3[this.currentIndex].url}')`;
    }
}
ImageSlider3Component.ɵfac = function ImageSlider3Component_Factory(t) { return new (t || ImageSlider3Component)(); };
ImageSlider3Component.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSlider3Component, selectors: [["image-slidersmall2"]], inputs: { slides3: "slides3" }, decls: 9, vars: 4, consts: [[1, "slider"], [1, "leftArrow", 3, "click"], [1, "rightArrow", 3, "click"], [1, "slide", 3, "ngStyle"], [1, "dotsContainer"], ["class", "dottt", 3, "click", 4, "ngFor", "ngForOf"], [1, "dottt", 3, "click"]], template: function ImageSlider3Component_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider3Component_Template_div_click_2_listener() { return ctx.goToPrevious(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "\u2770");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImageSlider3Component_Template_div_click_4_listener() { return ctx.goToNext(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "\u2771");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, ImageSlider3Component_div_8_Template, 2, 0, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](2, _c0, ctx.getCurrentSlideUrl()));
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.slides3);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"], _angular_common__WEBPACK_IMPORTED_MODULE_1__["NgForOf"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 200px !important;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 10px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: -50px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 30px;\n}\n\n.slidetext[_ngcontent-%COMP%]{\n  color: white;\n  font-size: 30px;\n  font-style: italic;\n  margin-left: 350px;\n}\n\n.name[_ngcontent-%COMP%]{\n  margin-top: -400px;\n  font-size: 80px;\n  color: #fff;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 500px;\n}\n\n.name2[_ngcontent-%COMP%]{\n  margin-top: -20px;\n  font-size: 100px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  align-items: center;\n  margin-left: 500px;\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src:local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%]{\n  font-family: monsterratBold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ob21lL2ltYWdlU2xpZGVyMy9jb21wb25lbnRzL2ltYWdlU2xpZGVyMy9pbWFnZVNsaWRlcjMuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0QixpQ0FBaUM7QUFDbkM7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixXQUFXO0VBQ1gsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixRQUFRO0VBQ1IsNkJBQTZCO0VBQzdCLFVBQVU7RUFDVixlQUFlO0VBQ2YsV0FBVztFQUNYLFVBQVU7RUFDVixlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLHdCQUF3QjtFQUN4QixVQUFVO0FBQ1o7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsZ0JBQWdCO0VBQ2hCLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsWUFBWTtFQUNaLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxZQUFZO0VBQ1osZUFBZTtFQUNmLGtCQUFrQjtFQUNsQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLFdBQVc7RUFDWCxnQkFBZ0I7RUFDaEIsbUJBQW1CO0VBQ25CLGtCQUFrQjtBQUNwQjs7QUFDQTtFQUNFLGlCQUFpQjtFQUNqQixnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLDhCQUE4QjtFQUM5QixnQ0FBZ0M7RUFDaEMsZ0JBQWdCO0VBQ2hCLG1CQUFtQjtFQUNuQixrQkFBa0I7QUFDcEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsNkNBQTZDO0FBQy9DOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0I7O0FBQ0E7RUFDRSwyQkFBMkI7QUFDN0IiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2hvbWUvaW1hZ2VTbGlkZXIzL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXIzL2ltYWdlU2xpZGVyMy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAyMDBweCAhaW1wb3J0YW50O1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IC01MHB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogMzBweDtcbn1cblxuLnNsaWRldGV4dHtcbiAgY29sb3I6IHdoaXRlO1xuICBmb250LXNpemU6IDMwcHg7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgbWFyZ2luLWxlZnQ6IDM1MHB4O1xufVxuXG4ubmFtZXtcbiAgbWFyZ2luLXRvcDogLTQwMHB4O1xuICBmb250LXNpemU6IDgwcHg7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXdlaWdodDogODAwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogNTAwcHg7XG59XG4ubmFtZTJ7XG4gIG1hcmdpbi10b3A6IC0yMHB4O1xuICBmb250LXNpemU6IDEwMHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiA1MDBweDtcbn1cblxuXG5AZm9udC1mYWNlIHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xuICBzcmM6bG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZlwiKTtcbn1cblxuaDIge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG4gIC8qIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xuICBzcmM6IHVybChhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZikgIWltcG9ydGFudDtcbiAgY29sb3I6IHJnYigxMywgNjIsIDkyKSAhaW1wb3J0YW50OyAqL1xufVxuaDN7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cbmg0e1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5oNXtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuaDZ7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cbmgxe1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSlider3Component, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slidersmall2',
                templateUrl: './imageSlider3.component.html',
                styleUrls: ['./imageSlider3.component.css'],
            }]
    }], null, { slides3: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "iRzA":
/*!*********************************************************************************************!*\
  !*** ./src/app/components/home/imageSlider/components/imageSlider/imageSlider.component.ts ***!
  \*********************************************************************************************/
/*! exports provided: ImageSliderComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSliderComponent", function() { return ImageSliderComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "ofXK");



const _c0 = function (a0) { return { "background-image": a0 }; };
class ImageSliderComponent {
    constructor() {
        this.slides = [];
        this.currentIndex = 0;
    }
    ngOnInit() {
        this.resetTimer();
    }
    ngOnDestroy() {
        window.clearTimeout(this.timeoutId);
    }
    resetTimer() {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
        }
        this.timeoutId = window.setTimeout(() => this.goToNext(), 3000);
    }
    goToPrevious() {
        const isFirstSlide = this.currentIndex === 0;
        const newIndex = isFirstSlide
            ? this.slides.length - 1
            : this.currentIndex - 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToNext() {
        const isLastSlide = this.currentIndex === this.slides.length - 1;
        const newIndex = isLastSlide ? 0 : this.currentIndex + 1;
        this.resetTimer();
        this.currentIndex = newIndex;
    }
    goToSlide(slideIndex) {
        this.resetTimer();
        this.currentIndex = slideIndex;
    }
    getCurrentSlideUrl() {
        return `url('${this.slides[this.currentIndex].url}')`;
    }
}
ImageSliderComponent.ɵfac = function ImageSliderComponent_Factory(t) { return new (t || ImageSliderComponent)(); };
ImageSliderComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ImageSliderComponent, selectors: [["image-slider"]], inputs: { slides: "slides" }, decls: 16, vars: 3, consts: [[1, "slider"], [1, "slide", 3, "ngStyle"], [1, "center"], [1, "name", "h3"], [1, "name2", "h3"], [1, "slidetext", "h4"], [1, "center2"], [1, "name21", "h3"], [1, "name22", "h3"], [1, "slidetext2", "h4"]], template: function ImageSliderComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "VIBRANT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "SHARP");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "p", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Unmatchable printing solutions for all your printing needs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "VIBRANT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "SHARP");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "Unmatchable printing solutions for all your printing needs");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](1, _c0, ctx.getCurrentSlideUrl()));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__["NgStyle"]], styles: [".slide[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  background-size: cover;\n  margin-top: -50px !important;\n  \n}\n\n.rightArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  right: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.leftArrow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translate(0, -50%);\n  left: 32px;\n  font-size: 45px;\n  color: #fff;\n  z-index: 1;\n  cursor: pointer;\n}\n\n.slider[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  z-index: 1;\n}\n\n.dotsContainer[_ngcontent-%COMP%] {\n  display: flex;\n  margin-top: 60px;\n  justify-content: center;\n}\n\n.dottt[_ngcontent-%COMP%] {\n  margin: 105px 3px;\n  cursor: pointer;\n  color: white;\n  font-size: 40px;\n}\n\n.slidetext[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 40px;\n  font-style: italic;\n  margin-left: 27%;\n  margin-top: 8%;\n  \n}\n\n.center[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.name[_ngcontent-%COMP%] {\n  margin-top: -30%;\n  font-size: 150px;\n  color: #fff;\n  font-weight: 800;\n  \n  \n  text-align: center;\n}\n\n.name2[_ngcontent-%COMP%] {\n  margin-top: -1%;\n  font-size: 170px;\n  color: transparent;\n  -webkit-text-stroke-width: 3px;\n  -webkit-text-stroke-color: white;\n  font-weight: 800;\n  text-align: center;\n  \n  \n\n}\n\n@font-face {\n  font-family: monsterratBold;\n  src: local(\"assets/fonts/Montserrat-Bold.ttf\");\n}\n\nh2[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n  \n}\n\nh3[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh4[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh5[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh6[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-family: monsterratBold;\n}\n\n.center2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.leftArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.rightArrow2[_ngcontent-%COMP%] {\n  display: none;\n}\n\n\n\n@media (max-width: 1800px) {\n  .name[_ngcontent-%COMP%] {\n    margin-top: -30%;\n    font-size: 120px;\n    color: #fff;\n    font-weight: 800;\n    text-align: center;\n    \n    \n  }\n\n  .name2[_ngcontent-%COMP%] {\n    margin-top: -1%;\n    font-size: 130px;\n    color: transparent;\n    -webkit-text-stroke-width: 3px;\n    -webkit-text-stroke-color: white;\n    font-weight: 800;\n    text-align: center;\n    \n    \n  }\n\n  .slidetext[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    margin-left: 25%;\n    \n  }\n}\n\n@media (max-width:700px) {\n  .slide[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 130%;\n    border-radius: 10px;\n    background-size: cover;\n    \n  }\n\n  .dotsContainer[_ngcontent-%COMP%] {\n    display: flex;\n    margin-top: -80px;\n    justify-content: center;\n  }\n\n  .center[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .rightArrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .leftArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    left: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .rightArrow2[_ngcontent-%COMP%] {\n    display: block;\n    position: absolute;\n    top: 30%;\n    transform: translate(0, -50%);\n    right: 12px;\n    font-size: 25px;\n    color: #fff;\n    z-index: 1;\n    cursor: pointer;\n  }\n\n  .center2[_ngcontent-%COMP%] {\n    display: block;\n    align-self: center;\n    padding-left: 15px;\n    padding-right: 15px;\n  }\n\n  .slidetext2[_ngcontent-%COMP%] {\n    color: white;\n    font-size: 30px;\n    font-style: italic;\n    \n    text-align: center;\n    margin-top: 20%;\n    \n  }\n\n  .name21[_ngcontent-%COMP%] {\n    margin-top: -430px !important;\n    font-size: 50px !important;\n    color: #fff !important;\n    font-weight: 800 !important;\n    text-align: center;\n    \n    \n  }\n\n  .name22[_ngcontent-%COMP%] {\n    margin-top: 10px !important;\n    font-size: 50px !important;\n    color: transparent !important;\n    -webkit-text-stroke-width: 3px !important;\n    -webkit-text-stroke-color: white !important;\n    font-weight: 800 !important;\n    text-align: center;\n    \n    \n  }\n\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ob21lL2ltYWdlU2xpZGVyL2NvbXBvbmVudHMvaW1hZ2VTbGlkZXIvaW1hZ2VTbGlkZXIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHNCQUFzQjtFQUN0Qiw0QkFBNEI7RUFDNUIsaUNBQWlDO0FBQ25DOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFFBQVE7RUFDUiw2QkFBNkI7RUFDN0IsV0FBVztFQUNYLGVBQWU7RUFDZixXQUFXO0VBQ1gsVUFBVTtFQUNWLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsUUFBUTtFQUNSLDZCQUE2QjtFQUM3QixVQUFVO0VBQ1YsZUFBZTtFQUNmLFdBQVc7RUFDWCxVQUFVO0VBQ1YsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1osVUFBVTtBQUNaOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGdCQUFnQjtFQUNoQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsZUFBZTtFQUNmLFlBQVk7RUFDWixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsWUFBWTtFQUNaLGVBQWU7RUFDZixrQkFBa0I7RUFDbEIsZ0JBQWdCO0VBQ2hCLGNBQWM7RUFDZCxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsZ0JBQWdCO0VBQ2hCLFdBQVc7RUFDWCxnQkFBZ0I7RUFDaEIseUJBQXlCO0VBQ3pCLHNCQUFzQjtFQUN0QixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLGtCQUFrQjtFQUNsQiw4QkFBOEI7RUFDOUIsZ0NBQWdDO0VBQ2hDLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIseUJBQXlCO0VBQ3pCLHNCQUFzQjs7QUFFeEI7O0FBR0E7RUFDRSwyQkFBMkI7RUFDM0IsOENBQThDO0FBQ2hEOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCOztzQ0FFb0M7QUFDdEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxhQUFhO0FBQ2Y7O0FBR0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBb0JHOztBQUdIO0VBQ0U7SUFDRSxnQkFBZ0I7SUFDaEIsZ0JBQWdCO0lBQ2hCLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLHlCQUF5QjtJQUN6QixzQkFBc0I7RUFDeEI7O0VBRUE7SUFDRSxlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQiw4QkFBOEI7SUFDOUIsZ0NBQWdDO0lBQ2hDLGdCQUFnQjtJQUNoQixrQkFBa0I7SUFDbEIseUJBQXlCO0lBQ3pCLHNCQUFzQjtFQUN4Qjs7RUFFQTtJQUNFLFlBQVk7SUFDWixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQixrQkFBa0I7RUFDcEI7QUFDRjs7QUFHQTtFQUNFO0lBQ0UsV0FBVztJQUNYLFlBQVk7SUFDWixtQkFBbUI7SUFDbkIsc0JBQXNCO0lBQ3RCLGlDQUFpQztFQUNuQzs7RUFFQTtJQUNFLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFVBQVU7SUFDVixlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCOztFQUVBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixRQUFRO0lBQ1IsNkJBQTZCO0lBQzdCLFdBQVc7SUFDWCxlQUFlO0lBQ2YsV0FBVztJQUNYLFVBQVU7SUFDVixlQUFlO0VBQ2pCOztFQUVBO0lBQ0UsY0FBYztJQUNkLGtCQUFrQjtJQUNsQixrQkFBa0I7SUFDbEIsbUJBQW1CO0VBQ3JCOztFQUVBO0lBQ0UsWUFBWTtJQUNaLGVBQWU7SUFDZixrQkFBa0I7SUFDbEIsc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixlQUFlO0lBQ2YsNkJBQTZCO0VBQy9COztFQUVBO0lBQ0UsNkJBQTZCO0lBQzdCLDBCQUEwQjtJQUMxQixzQkFBc0I7SUFDdEIsMkJBQTJCO0lBQzNCLGtCQUFrQjtJQUNsQixvQ0FBb0M7SUFDcEMsaUNBQWlDO0VBQ25DOztFQUVBO0lBQ0UsMkJBQTJCO0lBQzNCLDBCQUEwQjtJQUMxQiw2QkFBNkI7SUFDN0IseUNBQXlDO0lBQ3pDLDJDQUEyQztJQUMzQywyQkFBMkI7SUFDM0Isa0JBQWtCO0lBQ2xCLG9DQUFvQztJQUNwQyxpQ0FBaUM7RUFDbkM7O0FBRUYiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2hvbWUvaW1hZ2VTbGlkZXIvY29tcG9uZW50cy9pbWFnZVNsaWRlci9pbWFnZVNsaWRlci5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNsaWRlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgbWFyZ2luLXRvcDogLTUwcHggIWltcG9ydGFudDtcbiAgLyogYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyOyAqL1xufVxuXG4ucmlnaHRBcnJvdyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICByaWdodDogMzJweDtcbiAgZm9udC1zaXplOiA0NXB4O1xuICBjb2xvcjogI2ZmZjtcbiAgei1pbmRleDogMTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ubGVmdEFycm93IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gIGxlZnQ6IDMycHg7XG4gIGZvbnQtc2l6ZTogNDVweDtcbiAgY29sb3I6ICNmZmY7XG4gIHotaW5kZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAxMDAlO1xuICB6LWluZGV4OiAxO1xufVxuXG4uZG90c0NvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIG1hcmdpbi10b3A6IDYwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uZG90dHQge1xuICBtYXJnaW46IDEwNXB4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogNDBweDtcbn1cblxuLnNsaWRldGV4dCB7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiA0MHB4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIG1hcmdpbi1sZWZ0OiAyNyU7XG4gIG1hcmdpbi10b3A6IDglO1xuICAvKiBtYXJnaW46IGF1dG87ICovXG59XG5cbi5jZW50ZXIge1xuICBhbGlnbi1zZWxmOiBjZW50ZXI7XG59XG5cbi5uYW1lIHtcbiAgbWFyZ2luLXRvcDogLTMwJTtcbiAgZm9udC1zaXplOiAxNTBweDtcbiAgY29sb3I6ICNmZmY7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIC8qIGFsaWduLWl0ZW1zOiBjZW50ZXI7ICovXG4gIC8qIG1hcmdpbi1sZWZ0OiAzMiU7ICovXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLm5hbWUyIHtcbiAgbWFyZ2luLXRvcDogLTElO1xuICBmb250LXNpemU6IDE3MHB4O1xuICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgLXdlYmtpdC10ZXh0LXN0cm9rZS1jb2xvcjogd2hpdGU7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgLyogYWxpZ24taXRlbXM6IGNlbnRlcjsgKi9cbiAgLyogbWFyZ2luLWxlZnQ6IDM0JTsgKi9cblxufVxuXG5cbkBmb250LWZhY2Uge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG4gIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZlwiKTtcbn1cblxuaDIge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG4gIC8qIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0O1xuICBzcmM6IHVybChhc3NldHMvZm9udHMvTW9udHNlcnJhdC1Cb2xkLnR0ZikgIWltcG9ydGFudDtcbiAgY29sb3I6IHJnYigxMywgNjIsIDkyKSAhaW1wb3J0YW50OyAqL1xufVxuXG5oMyB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDQge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbmg1IHtcbiAgZm9udC1mYW1pbHk6IG1vbnN0ZXJyYXRCb2xkO1xufVxuXG5oNiB7XG4gIGZvbnQtZmFtaWx5OiBtb25zdGVycmF0Qm9sZDtcbn1cblxuaDEge1xuICBmb250LWZhbWlseTogbW9uc3RlcnJhdEJvbGQ7XG59XG5cbi5jZW50ZXIyIHtcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuLmxlZnRBcnJvdzIge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4ucmlnaHRBcnJvdzIge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG5cbi8qIEBtZWRpYSAobWluLXdpZHRoOjE4NTBweCkge1xuICAubmFtZSB7XG4gICAgcGFkZGluZy10b3A6IC0xMDAlICFpbXBvcnRhbnQ7XG4gICAgZm9udC1zaXplOiAxMDBweDtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICBmb250LXdlaWdodDogODAwO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgbWFyZ2luLWxlZnQ6IDM4JTtcbiAgfVxuXG4gIC5uYW1lMiB7XG4gICAgbWFyZ2luLXRvcDogLTIwcHg7XG4gICAgZm9udC1zaXplOiAxMDBweDtcbiAgICBjb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgLXdlYmtpdC10ZXh0LXN0cm9rZS13aWR0aDogM3B4O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2UtY29sb3I6IHdoaXRlO1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW4tbGVmdDogMzglO1xuICB9XG59ICovXG5cblxuQG1lZGlhIChtYXgtd2lkdGg6IDE4MDBweCkge1xuICAubmFtZSB7XG4gICAgbWFyZ2luLXRvcDogLTMwJTtcbiAgICBmb250LXNpemU6IDEyMHB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIC8qIGFsaWduLWl0ZW1zOiBjZW50ZXI7ICovXG4gICAgLyogbWFyZ2luLWxlZnQ6IDMwJTsgKi9cbiAgfVxuXG4gIC5uYW1lMiB7XG4gICAgbWFyZ2luLXRvcDogLTElO1xuICAgIGZvbnQtc2l6ZTogMTMwcHg7XG4gICAgY29sb3I6IHRyYW5zcGFyZW50O1xuICAgIC13ZWJraXQtdGV4dC1zdHJva2Utd2lkdGg6IDNweDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZTtcbiAgICBmb250LXdlaWdodDogODAwO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAvKiBhbGlnbi1pdGVtczogY2VudGVyOyAqL1xuICAgIC8qIG1hcmdpbi1sZWZ0OiAzMiU7ICovXG4gIH1cblxuICAuc2xpZGV0ZXh0IHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICBtYXJnaW4tbGVmdDogMjUlO1xuICAgIC8qIG1hcmdpbjogYXV0bzsgKi9cbiAgfVxufVxuXG5cbkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KSB7XG4gIC5zbGlkZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAxMzAlO1xuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgICAvKiBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7ICovXG4gIH1cblxuICAuZG90c0NvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tdG9wOiAtODBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuXG4gIC5jZW50ZXIge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cblxuICAubGVmdEFycm93IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG5cbiAgLnJpZ2h0QXJyb3cge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cblxuICAubGVmdEFycm93MiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMzAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC01MCUpO1xuICAgIGxlZnQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG5cbiAgLnJpZ2h0QXJyb3cyIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAzMCU7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTUwJSk7XG4gICAgcmlnaHQ6IDEycHg7XG4gICAgZm9udC1zaXplOiAyNXB4O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHotaW5kZXg6IDE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG5cbiAgLmNlbnRlcjIge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcbiAgICBwYWRkaW5nLWxlZnQ6IDE1cHg7XG4gICAgcGFkZGluZy1yaWdodDogMTVweDtcbiAgfVxuXG4gIC5zbGlkZXRleHQyIHtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICAvKiBtYXJnaW4tbGVmdDogMTElOyAqL1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBtYXJnaW4tdG9wOiAyMCU7XG4gICAgLyogd2lkdGg6IDEwMHB4ICFpbXBvcnRhbnQ7ICovXG4gIH1cblxuICAubmFtZTIxIHtcbiAgICBtYXJnaW4tdG9wOiAtNDMwcHggIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDUwcHggIWltcG9ydGFudDtcbiAgICBjb2xvcjogI2ZmZiAhaW1wb3J0YW50O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDAgIWltcG9ydGFudDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgLyogYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50OyAqL1xuICAgIC8qIG1hcmdpbi1sZWZ0OiAxNSUgIWltcG9ydGFudDsgKi9cbiAgfVxuXG4gIC5uYW1lMjIge1xuICAgIG1hcmdpbi10b3A6IDEwcHggIWltcG9ydGFudDtcbiAgICBmb250LXNpemU6IDUwcHggIWltcG9ydGFudDtcbiAgICBjb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLXdpZHRoOiAzcHggIWltcG9ydGFudDtcbiAgICAtd2Via2l0LXRleHQtc3Ryb2tlLWNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDAgIWltcG9ydGFudDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgLyogYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50OyAqL1xuICAgIC8qIG1hcmdpbi1sZWZ0OiAyMSUgIWltcG9ydGFudDsgKi9cbiAgfVxuXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ImageSliderComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'image-slider',
                templateUrl: './imageSlider.component.html',
                styleUrls: ['./imageSlider.component.css'],
            }]
    }], null, { slides: [{
            type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"]
        }] }); })();


/***/ }),

/***/ "p6Jk":
/*!*******************************************************************!*\
  !*** ./src/app/components/home/imageSlider/imageSlider.module.ts ***!
  \*******************************************************************/
/*! exports provided: ImageSliderModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ImageSliderModule", function() { return ImageSliderModule; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/imageSlider/imageSlider.component */ "iRzA");




class ImageSliderModule {
}
ImageSliderModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: ImageSliderModule });
ImageSliderModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function ImageSliderModule_Factory(t) { return new (t || ImageSliderModule)(); }, imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](ImageSliderModule, { declarations: [_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_2__["ImageSliderComponent"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]], exports: [_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_2__["ImageSliderComponent"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ImageSliderModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"]],
                exports: [_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_2__["ImageSliderComponent"]],
                declarations: [_components_imageSlider_imageSlider_component__WEBPACK_IMPORTED_MODULE_2__["ImageSliderComponent"]],
            }]
    }], null, null); })();


/***/ }),

/***/ "pYTw":
/*!***********************************************************************!*\
  !*** ./src/app/components/service-second/service-second.component.ts ***!
  \***********************************************************************/
/*! exports provided: ServiceSecondComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ServiceSecondComponent", function() { return ServiceSecondComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../parts/header/header.component */ "yswu");
/* harmony import */ var _imageSlider_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./imageSlider/components/imageSlider2/imageSlider2.component */ "Nouw");
/* harmony import */ var _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../parts/footer/footer.component */ "PHV/");





class ServiceSecondComponent {
    constructor() {
        this.slides = [
            { url: '/assets/images/Updated_Images/information-sign-wall.jpg', title: 'beach' },
        ];
    }
    ngOnInit() {
    }
}
ServiceSecondComponent.ɵfac = function ServiceSecondComponent_Factory(t) { return new (t || ServiceSecondComponent)(); };
ServiceSecondComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: ServiceSecondComponent, selectors: [["app-service-second"]], decls: 377, vars: 2, consts: [[1, "about-us", "pb-6", "hide_in_mobile"], [3, "slides"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section"], [1, "container-fluid", "mt-8", "signage_design_service_one"], [1, "about-image-box", "pt-8"], [1, "row", "d-flex", "align-items-center", "justify-content-between"], [1, "col-lg-6"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 2 - 2SS - Signage & Wayfinding.png", "alt", "", 1, "signange_wayfinding_img"], [1, "col-lg-6", "mb-4", "mt-3", "sig_wayfin_descr"], [1, "m-0", 2, "color", "rgb(67, 66, 66)", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "position-relative"], [1, "about-content"], [1, "mb-2", "pb-2", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "row", 2, "margin-top", "5%"], [1, "col-md-7"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 2.png", "alt", "", 1, "signange_wayfinding_1_img"], [1, "col-md-5"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 4.png", "alt", "", 1, "signange_wayfinding_2_img"], ["id", "channellettersID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_1"], [1, "container-fluid", "signageandgraphicdesignForFooter", "chennal_letters_main"], [1, "row", "chnl_letters"], [1, "col-md-5", "mb-4", "chnl_descr"], [2, "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], [1, "mt-3", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], [1, "col-md-7", "d-flex"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 333.png", "alt", "", 1, "channel_letters_1_img"], ["id", "boxsignsID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_2"], [1, "container-fluid", "box_signs_background", "box_signs_main"], [1, "row", "box_signs"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 5 - 4SBS - Signage & Wayfinding.png", "alt", "", 1, "box_signs_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 5.png", "alt", "", 1, "box_signs_2_img"], [1, "col-md-5", "box_signs_descr"], ["id", "pylonsignsID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_3"], [1, "pylon_signs_background", "pylon_signs"], [1, "row"], [1, "col-md-5", "pylon_decr"], [1, "", 2, "font-size", "30px", "font-family", "'regular' , sans-serif", "color", "black"], [1, "mt-3", 2, "font-size", "33px"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 666.png", "alt", "", 1, "pylonsigns_1_img"], ["id", "neonsignsID"], [1, ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 082504.png", "alt", "", 1, "neon_signs_1_img"], [1, "col-md-5", "neon_signs_descr"], [1, "mt-3", 2, "font-size", "31px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["id", "litsignsID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_5"], [1, "pylon_signs_background", "lit_signs"], [1, "col-md-5", "lit_signs_descr"], [2, "margin-top", "10%", "font-size", "60px", "color", "rgb(27, 41, 71)", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 888.png", "alt", "", 1, "lit_signs_1_img"], ["id", "wayfindingsignsID"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_6"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 091144.png", "alt", "", 1, "wayfinding_signs_1_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot_2024-05-09_091651-removebg-preview.png", "alt", "", 1, "wayfinding_signs_2_img"], [1, "mt-3", "signagedesc", 2, "font-size", "33px", "font-family", "'lights' , sans-serif", "color", "rgb(106, 103, 103)"], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot_2024-05-09_091651-removebg-preview.png", "alt", "", 1, "wayfinding_signs_4_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 10 - 8SWS - Signage & Wayfinding.png", "alt", "", 1, "wayfinding_signs_3_img"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_7"], [1, "hide_in_pc", "about-us", "pb-6"], [1, "home_carousel"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile"], [1, "", 2, "margin-top", "5% !important"], [1, "container", "mt-4"], [1, "about-image-box"], [1, "col-lg-7", "col-sm-12", "mb-4", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_14.png", "alt", ""], [1, "col-lg-4", "col-sm-12", "mt-3"], [1, "m-0", 2, "color", "black", "font-size", "30px", "font-family", "mermaid"], [1, "about-image", "p-3", "mt-3", "box-shadow", "position-relative"], [1, "border-b", "mb-2", "pb-2", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], [1, "col-lg-1"], [1, "col-md-6", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_15.png", "alt", ""], [1, "col-md-3", "mobie_marketing_strategy"], [1, "", 2, "margin-top", "0px", "color", "black", "font-size", "30px", "font-family", "mermaid"], [1, "mt-3", "mobilediscription", 2, "font-size", "20px", "font-family", "'lights' , sans-serif"], ["loading", "lazy", "src", "assets/images/Updated_Images/image 3 - 3SCL - Signage & Wayfinding.png", "alt", "", 1, "channel_letters_3_img_mobile"], [1, "col-md-3", "hide_in_mobile"], ["loading", "lazy", "src", "assets/images/demo_16.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_1"], ["loading", "lazy", "src", "assets/images/demo_18.png", "alt", ""], [1, "", 2, "margin-top", "50px", "color", "black", "font-size", "30px", "font-family", "mermaid"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 5.png", "alt", "", 1, "box_signs_2_img_mobile"], ["loading", "lazy", "src", "assets/images/demo_17.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_19.png", "alt", ""], [1, "mobilediscription", 2, "font-size", "20px", "font-family", "'regular' , sans-serif", "color", "black"], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 6.png", "alt", "", 1, "pylonsigns_1_img_mobile"], ["loading", "lazy", "src", "assets/images/demo_20.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_22.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Screenshot 2024-05-09 082504.png", "alt", "", 1, "neon_signs_1_img_mobile"], ["loading", "lazy", "src", "assets/images/demo_21.png", "alt", ""], ["loading", "lazy", "src", "assets/images/Updated_Images/Asset 3001.png", "alt", "", 1, "center_section_mobile_12"], ["loading", "lazy", "src", "assets/images/demo_23.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_24.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_26.png", "alt", ""], ["loading", "lazy", "src", "assets/images/demo_25.png", "alt", ""]], template: function ServiceSecondComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "section", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "image-slider2", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "img", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "SIGNAGE & WAYFINDING");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "As one of the leading manufacturer of Signage & Wayfinding signs; we offer a wide range of products that contribute to the safety and enhancement of our urban space ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " At Microprint, we\u2019re reshaping urban navigation by offering different types of wayfinding signs designed for your needs. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](22, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " With a 30 years of experience, we understand the evolving urban landscape and adapt our processes to deliver effective, innovative wayfinding signage.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](24, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "img", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](29, "img", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](31, "img", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "div", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "p", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, "CHANNEL LETTERS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "p", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, "These are 3-dimensional letters, numbers or characters usually 3-6 inches deep made out of aluminum or stainless steel. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](40, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](41, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, " Channel Letters are often used as a brand\u2019s primary outdoor sign. The depth of this sign literally makes the brand stand-out! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](43, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](44, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, " PRO - Channel Letter signs can be made");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](46, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](47, " front, back or halo lit. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](49, "img", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](51, "img", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](53, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](55, "img", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](56, "img", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](57, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](58, "p", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](59, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](60, "BOX SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](61, "p", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](62, "Box signs are usually lightbox signages which are attractive and one of the most effective ways to improve your business presence. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](63, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](64, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](65, " Box Signs have a huge customizable option with respect to size, shape, style or graphic, and signs with printed, painted, or embossed faces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](66, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](67, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](68, " PRO - Box Signs increases brand visibility not only at night but in the day as well. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](69, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](70, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](71, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](72, "div", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](73, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](74, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](75, "p", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](76, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](77, "PYLON SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](78, "p", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](79, "Get your brand noticed from a great distance to passing traffic. With this heavy duty pylon sign installed in your premise be assured of getting greater benefits- ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](80, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](81, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](82, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](83, "\u2022 High visibility");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](84, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](85, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](86, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](87, "\u2022 Looks Attractive");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](88, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](89, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](90, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](91, "\u2022 Easier to be Found");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](92, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](93, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](94, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](95, "\u2022 Brand Awareness");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](96, "p", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](97, "PRO - A pylon sign literally makes your brand Stand-Out!");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](98, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](99, "img", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](100, "div", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](101, "img", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](102, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](103, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](104, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](105, "img", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](106, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](107, "p", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](108, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](109, "NEON SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](110, "p", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](111, "One of the classics that brands still consider modern & futuristic are Neon Signs. The bright glow emitted from a neon sign easily grabs the attention of the passing audience. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](112, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](113, " Date back all the way to the 1920s, these signs are still popular majorly among the restaurants & bars. May it be a simple \u2018Open / Close\u2019 sign or just some artistic wall decor piece to elevate your space. Indoor neon signs have a great impact in darker spaces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](114, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](115, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](116, " PRO - Neon Signs never run out of style! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](117, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](118, "div", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](119, "img", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](120, "div", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](121, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](122, "div", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](123, "p", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](124, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](125, "LIT SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](126, "p", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](127, "LED Lit Signs are extensively used for commercial signage. But now-a-days beyond commerce, LED signs are getting popular among community groups, hospitality, retail, government buildings, residence, institutes, memorials & public parks. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](128, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](129, " With our amalgamation of a Front, Back or a Halo Lit LED Sign, you can create a visual impact on your brand. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](130, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](131, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](132, " Pro - LED Lit Signs being robust and durable, are pocket-friendly and eco-friendly! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](133, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](134, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](135, "img", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](136, "div", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](137, "img", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](138, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](139, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](140, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](141, "img", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](142, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](143, "img", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](144, "p", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](145, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](146, "WAYFINDING SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](147, "p", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](148, "A simplified visual approach to guide individual from a source to a destination. The process of designing a wayfinding program involves a comprehensive process that is user-focussed and requires a combination of technical know ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](149, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](150, " -ledge and innovative skills ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](151, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](152, " We extensively work with 4 types of Wayfinding ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](153, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](154, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](155, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](156, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](157, "\u2022 Directional");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](158, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](159, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](160, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](161, "\u2022 Identification (Destination)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](162, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](163, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](164, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](165, "\u2022 Information (You are here)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](166, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](167, "li", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](168, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](169, "\u2022 Regulatory (Mandatory / warning)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](170, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](171, "img", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](172, "img", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](173, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](174, "img", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](175, "section", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](176, "div", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](177, "image-slider2", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](178, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](179, "img", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](180, "div", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](181, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](182, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](183, "div", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](184, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](185, "div", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](186, "img", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](187, "div", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](188, "p", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](189, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](190, "Signage & Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](191, "div", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](192, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](193, "p", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](194, "As one of the leading manufacturer of Signage & Wayfinding signs; we offer a wide range of products that contribute to the safety and enhancement of our urban space ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](195, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](196, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](197, " At Microprint, we\u2019re reshaping urban navigation by offering different types of wayfinding signs designed for your needs. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](198, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](199, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](200, " With a 30 years of experience, we understand the evolving urban landscape and adapt our processes to deliver effective, innovative wayfinding signage.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](201, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](202, "div", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](203, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](204, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](205, "img", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](206, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](207, "img", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](208, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](209, "img", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](210, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](211, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](212, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](213, "img", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](214, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](215, "p", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](216, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](217, "Channel ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](218, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](219, "Letters");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](220, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](221, " These are 3-dimensional letters, numbers or characters usually 3-6 inches deep made out of aluminum or stainless steel. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](222, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](223, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](224, " Channel Letters are often used as a brand\u2019s primary outdoor sign. The depth of this sign literally makes the brand stand-out! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](225, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](226, " PRO - Channel Letter signs can be made");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](227, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](228, " front, back or halo lit. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](229, "img", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](230, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](231, "img", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](232, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](233, "img", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](234, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](235, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](236, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](237, "img", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](238, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](239, "p", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](240, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](241, "BOX ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](242, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](243, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](244, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](245, " Box signs are usually lightbox signages which are attractive and one of the most effective ways to improve your business presence. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](246, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](247, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](248, " Box Signs have a huge customizable option with respect to size, shape, style or graphic, and signs with printed, painted, or embossed faces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](249, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](250, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](251, " PRO - Box Signs increases brand visibility not only at night but in the day as well. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](252, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](253, "img", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](254, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](255, "img", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](256, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](257, "img", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](258, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](259, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](260, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](261, "img", 87);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](262, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](263, "p", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](264, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](265, "PYLON ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](266, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](267, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](268, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](269, " Get your brand noticed from a great distance to passing traffic. With this heavy duty pylon sign installed in your premise be assured of getting greater benefits- ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](270, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](271, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](272, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](273, "\u2022 High visibility");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](274, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](275, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](276, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](277, "\u2022 Looks Attractive");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](278, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](279, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](280, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](281, "\u2022 Easier to be Found");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](282, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](283, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](284, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](285, "\u2022 Brand Awareness");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](286, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](287, " PRO - A pylon sign literally makes your brand Stand-Out!");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](288, "img", 89);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](289, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](290, "img", 90);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](291, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](292, "img", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](293, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](294, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](295, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](296, "img", 91);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](297, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](298, "p", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](299, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](300, "NEON ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](301, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](302, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](303, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](304, " One of the classics that brands still consider modern & futuristic are Neon Signs. The bright glow emitted from a neon sign easily grabs the attention of the passing audience. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](305, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](306, " Date back all the way to the 1920s, these signs are still popular majorly among the restaurants & bars. May it be a simple \u2018Open / Close\u2019 sign or just some artistic wall decor piece to elevate your space. Indoor neon signs have a great impact in darker spaces. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](307, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](308, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](309, " PRO - Neon Signs never run out of style! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](310, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](311, "img", 92);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](312, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](313, "img", 93);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](314, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](315, "img", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](316, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](317, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](318, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](319, "img", 95);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](320, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](321, "p", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](322, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](323, "LIT ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](324, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](325, "SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](326, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](327, " LED Lit Signs are extensively used for commercial signage. But now-a-days beyond commerce, LED signs are getting popular among community groups, hospitality, retail, government buildings, residence, institutes, memorials & public parks. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](328, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](329, " With our amalgamation of a Front, Back or a Halo Lit LED Sign, you can create a visual impact on your brand. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](330, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](331, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](332, " Pro - LED Lit Signs being robust and durable, are pocket-friendly and eco-friendly! ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](333, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](334, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](335, "img", 96);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](336, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](337, "img", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](338, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](339, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](340, "div", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](341, "img", 97);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](342, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](343, "p", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](344, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](345, "WAYFINDING SIGNS");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](346, "p", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](347, " A simplified visual approach to guide individual from a source to a destination. The process of designing a wayfinding program involves a comprehensive process that is user-focussed and requires a combination of technical know ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](348, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](349, " -ledge and innovative skills ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](350, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](351, " We extensively work with 4 types of Wayfinding ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](352, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](353, "ul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](354, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](355, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](356, "\u2022 Directional");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](357, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](358, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](359, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](360, "\u2022 Identification (Destination)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](361, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](362, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](363, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](364, "\u2022 Information (You are here)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](365, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](366, "li", 88);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](367, "b");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](368, "\u2022 Regulatory (Mandatory / warning)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](369, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](370, "img", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](371, "img", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](372, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](373, "img", 98);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](374, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](375, "img", 94);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](376, "app-footer");
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](175);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("slides", ctx.slides);
    } }, directives: [_parts_header_header_component__WEBPACK_IMPORTED_MODULE_1__["HeaderComponent"], _imageSlider_components_imageSlider2_imageSlider2_component__WEBPACK_IMPORTED_MODULE_2__["ImageSlider2Component"], _parts_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__["FooterComponent"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n.home_carousel[_ngcontent-%COMP%]{\r\n    width: 100%; \r\n    height: 600px; \r\n    margin-top: -45px;\r\n    \r\n}\r\n\r\n@media (max-width:700px) {\r\n    .home_carousel[_ngcontent-%COMP%]{\r\n        width: 100%; \r\n        height: 500px; \r\n        margin-top: -45px;\r\n        \r\n    }\r\n}\r\n\r\n.signange_wayfinding_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n    \r\n}\r\n\r\n.sig_wayfin_descr[_ngcontent-%COMP%]{\r\n    padding-right: 10%;\r\n}\r\n\r\n.signange_wayfinding_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.signange_wayfinding_2_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.chnl_letters[_ngcontent-%COMP%]{\r\n    padding-top: 10%;\r\n    padding-bottom: 10%;\r\n}\r\n\r\n.chnl_descr[_ngcontent-%COMP%]{\r\n    padding-left: 10%;\r\n}\r\n\r\n.channel_letters_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-left: 15%;\r\n    margin-top: -8%;\r\n}\r\n\r\n.channel_letters_2_img[_ngcontent-%COMP%]{\r\n    width: 10%;\r\n    height: 25%;\r\n    margin-left: 20%;\r\n    margin-right: -20%;\r\n}\r\n\r\n.channel_letters_3_img[_ngcontent-%COMP%]{\r\n    width: 20%;\r\n    height: 40%;\r\n    margin-top: 15%;\r\n    margin-left: -10%;\r\n    margin-right: 25%;\r\n}\r\n\r\n.channel_letters_3_img_mobile[_ngcontent-%COMP%]{\r\n    width: 60%;\r\n    height: 40%;\r\n    margin-top: 2%;\r\n    margin-left: 10%;\r\n    margin-right: 25%;\r\n    padding-bottom: 15%;\r\n}\r\n\r\n\r\n\r\n.channel_letters_4_img[_ngcontent-%COMP%]{\r\n    width: 25%;\r\n    height: 80%;\r\n    \r\n    margin-left: 15%;\r\n    margin-right: -14%;\r\n}\r\n\r\n.channel_letters_5_img[_ngcontent-%COMP%]{\r\n    width: 20%;\r\n    height: 70%;\r\n    \r\n    \r\n}\r\n\r\n.box_signs[_ngcontent-%COMP%]{\r\n    \r\n    \r\n}\r\n\r\n.box_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 50%;\r\n    height: 100%;\r\n    z-index: 1;\r\n}\r\n\r\n.box_signs_2_img[_ngcontent-%COMP%]{\r\n    width: 50%;\r\n    height: 50%;\r\n    margin-left: -16%;\r\n    margin-top: 10%;\r\n}\r\n\r\n.box_signs_2_img_mobile[_ngcontent-%COMP%]{\r\n    width: 90%;\r\n    height: 40%;\r\n    margin-left: 3%;\r\n    margin-right: 6%;\r\n    margin-top: 10%;\r\n    padding-bottom: 15%;\r\n}\r\n\r\n\r\n\r\n.col_img[_ngcontent-%COMP%]{\r\n    display: flex;\r\n    flex-direction: column;\r\n    \r\n    height: 83%;\r\n    margin-left: 70%;\r\n}\r\n\r\n.pylonsigns_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-left: 5%;\r\n    \r\n    \r\n    \r\n}\r\n\r\n.pylonsigns_1_img_mobile[_ngcontent-%COMP%]{\r\n    width: 55%;\r\n    height: 43%;\r\n    margin-left: 20%;\r\n    \r\n    \r\n    \r\n}\r\n\r\n.pylonsigns_2_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 83%;\r\n    margin-left: 12%;\r\n    margin-right: auto;\r\n    margin-top: auto;\r\n    margin-bottom: 0;\r\n    position: absolute;\r\n    z-index: 0;\r\n    overflow: hidden !important;\r\n}\r\n\r\n.pylonsigns_3_img[_ngcontent-%COMP%]{\r\n    width: 70%;\r\n    height: 30%;\r\n    margin-left: 25%;\r\n    z-index: 1;\r\n    \r\n    rotate: calc(90deg);\r\n}\r\n\r\n.pylonsigns_4_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 70%;\r\n    \r\n    z-index: 1;\r\n}\r\n\r\n.pylon_decr[_ngcontent-%COMP%]{\r\n    padding-top: 7%;\r\n    padding-bottom: 5%;\r\n    padding-left: 8%;\r\n}\r\n\r\n.neon_signs_descr[_ngcontent-%COMP%]{\r\n    \r\n    justify-content:center ;\r\n    padding-top: 7%;\r\n    padding-LEFT: 4%;\r\n    padding-right: 10%;\r\n}\r\n\r\n@media (min-width:1800px){\r\n    .neon_signs_descr[_ngcontent-%COMP%]{\r\n        justify-content:center ;\r\n        padding-top: 5%;\r\n        padding-LEFT: 4%;\r\n        padding-right: 10%;\r\n    }\r\n}\r\n\r\n.neon_signs[_ngcontent-%COMP%]{\r\n    margin-top: -7%;\r\n}\r\n\r\n.box_signs_descr[_ngcontent-%COMP%]{\r\n    padding-top: 10%;\r\n    padding-right: 5%;\r\n}\r\n\r\n.neon_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 80%;\r\n}\r\n\r\n.neon_signs_1_img_mobile[_ngcontent-%COMP%]{\r\n    padding-top: 15%;\r\n    width: 100%;\r\n    height: 40%;\r\n}\r\n\r\n.box_signs_main[_ngcontent-%COMP%]{\r\n    margin-top: -12.5% !important;\r\n}\r\n\r\n.lit_signs[_ngcontent-%COMP%]{\r\n    margin-top: -8% !important;\r\n}\r\n\r\n.pylon_signs[_ngcontent-%COMP%], .chennal_letters_main[_ngcontent-%COMP%]{\r\n    margin-top: -9.9%;\r\n}\r\n\r\n.lit_signs_descr[_ngcontent-%COMP%]{\r\n    justify-content:center ;\r\n    padding-top: 3%;\r\n    padding-left: 10%;\r\n    padding-right: 4%;\r\n}\r\n\r\n.lit_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 95%;\r\n}\r\n\r\n.signagedesc[_ngcontent-%COMP%]{\r\n    padding-right: 10%;\r\n}\r\n\r\n.wayfinding_signs_1_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\n.wayfinding_signs_2_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 11%;\r\n    margin-left: 60%;\r\n}\r\n\r\n.wayfinding_signs_4_img[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    height: 11%;\r\n    margin-left: 30%;\r\n    margin-top: 18%;\r\n    position: absolute;\r\n}\r\n\r\n.wayfinding_signs_3_img[_ngcontent-%COMP%]{\r\n    width: 40%;\r\n    height: 20%;\r\n    margin-top: 2%;\r\n    margin-left: 60%;\r\n}\r\n\r\n.center_section[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n}\r\n\r\n.center_section_1[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -12%;\r\n}\r\n\r\n.center_section_2[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -27%;\r\n}\r\n\r\n.center_section_3[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: 0%;\r\n}\r\n\r\n.center_section_5[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -18%;\r\n}\r\n\r\n.center_section_6[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -2.5%;\r\n}\r\n\r\n.center_section_7[_ngcontent-%COMP%]{\r\n    width: 100%;\r\n    margin-top: -0%;\r\n}\r\n\r\n.center_section_mobile[_ngcontent-%COMP%]{\r\n    margin-top: 74% !important;\r\n}\r\n\r\n.center_section_mobile_1[_ngcontent-%COMP%]{\r\n    margin-top: 5%;\r\n}\r\n\r\n.center_section_mobile_12[_ngcontent-%COMP%]{\r\n    margin-top: 12%;\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zZXJ2aWNlLXNlY29uZC9zZXJ2aWNlLXNlY29uZC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFDQTtJQUNJLHFCQUFxQjtJQUNyQixnREFBZ0Q7QUFDcEQ7O0FBRUE7SUFDSSxvQkFBb0I7SUFDcEIsK0NBQStDO0FBQ25EOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGlEQUFpRDtBQUNyRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixrREFBa0Q7QUFDdEQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsOENBQThDO0FBQ2xEOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUdBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksb0JBQW9CO0FBQ3hCOztBQU1BO0lBQ0ksV0FBVztJQUNYLGFBQWE7SUFDYixpQkFBaUI7SUFDakIsbUJBQW1CO0FBQ3ZCOztBQUdBO0lBQ0k7UUFDSSxXQUFXO1FBQ1gsYUFBYTtRQUNiLGlCQUFpQjtRQUNqQixtQkFBbUI7SUFDdkI7QUFDSjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxZQUFZO0lBQ1osc0JBQXNCO0FBQzFCOztBQUVBO0lBQ0ksa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBR0E7SUFDSSxnQkFBZ0I7SUFDaEIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFlBQVk7SUFDWixnQkFBZ0I7SUFDaEIsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZUFBZTtJQUNmLGlCQUFpQjtJQUNqQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGNBQWM7SUFDZCxnQkFBZ0I7SUFDaEIsaUJBQWlCO0lBQ2pCLG1CQUFtQjtBQUN2Qjs7QUFFQTs7R0FFRzs7QUFFSDtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsc0JBQXNCO0lBQ3RCLGdCQUFnQjtJQUNoQixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLHNCQUFzQjtJQUN0QixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsd0JBQXdCO0FBQzVCOztBQUVBO0lBQ0ksVUFBVTtJQUNWLFlBQVk7SUFDWixVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGlCQUFpQjtJQUNqQixlQUFlO0FBQ25COztBQUVBO0lBQ0ksVUFBVTtJQUNWLFdBQVc7SUFDWCxlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLGVBQWU7SUFDZixtQkFBbUI7QUFDdkI7O0FBRUE7Ozs7R0FJRzs7QUFHSDtJQUNJLGFBQWE7SUFDYixzQkFBc0I7SUFDdEIsZ0JBQWdCO0lBQ2hCLFdBQVc7SUFDWCxnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsWUFBWTtJQUNaLGVBQWU7SUFDZixzQkFBc0I7SUFDdEIsd0JBQXdCO0lBQ3hCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0lBQ2hCLHNCQUFzQjtJQUN0Qix3QkFBd0I7SUFDeEIsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQixnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLFVBQVU7SUFDViwyQkFBMkI7QUFDL0I7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsV0FBVztJQUNYLGdCQUFnQjtJQUNoQixVQUFVO0lBQ1YsOEJBQThCO0lBQzlCLG1CQUFtQjtBQUN2Qjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0lBQ1gsc0JBQXNCO0lBQ3RCLFVBQVU7QUFDZDs7QUFFQTtJQUNJLGVBQWU7SUFDZixrQkFBa0I7SUFDbEIsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksNEJBQTRCO0lBQzVCLHVCQUF1QjtJQUN2QixlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJO1FBQ0ksdUJBQXVCO1FBQ3ZCLGVBQWU7UUFDZixnQkFBZ0I7UUFDaEIsa0JBQWtCO0lBQ3RCO0FBQ0o7O0FBRUE7SUFDSSxlQUFlO0FBQ25COztBQUVBO0lBQ0ksZ0JBQWdCO0lBQ2hCLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLDZCQUE2QjtBQUNqQzs7QUFFQTtJQUNJLDBCQUEwQjtBQUM5Qjs7QUFHQTtJQUNJLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLHVCQUF1QjtJQUN2QixlQUFlO0lBQ2YsaUJBQWlCO0lBQ2pCLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxXQUFXO0FBQ2Y7O0FBR0E7SUFDSSxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsWUFBWTtBQUNoQjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7SUFDWCxnQkFBZ0I7SUFDaEIsZUFBZTtJQUNmLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLFVBQVU7SUFDVixXQUFXO0lBQ1gsY0FBYztJQUNkLGdCQUFnQjtBQUNwQjs7QUFHQTtJQUNJLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksV0FBVztJQUNYLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksV0FBVztJQUNYLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxlQUFlO0FBQ25COztBQUlBO0lBQ0ksMEJBQTBCO0FBQzlCOztBQUdBO0lBQ0ksY0FBYztBQUNsQjs7QUFFQTtJQUNJLGVBQWU7QUFDbkIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3NlcnZpY2Utc2Vjb25kL3NlcnZpY2Utc2Vjb25kLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE0NUxJR0hULlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTc1Qk9MRC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZWRpdW1zJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTY1TUVESVVNLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ3JlZ3VsYXInO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNTVSRUdVTEFSLlRURlwiKTtcclxufVxyXG5cclxuQGZvbnQtZmFjZSB7XHJcbiAgICBmb250LWZhbWlseTogJ21lcm1haWQnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvTWVybWFpZDEwMDEudHRmXCIpO1xyXG59XHJcblxyXG4udG9wX3NlcnZpY2VfZm9udG1lZGl1bSB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcblxyXG5wIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbGlnaHRzJztcclxufVxyXG5cclxuaDIge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmgzIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNCB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDUge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg2IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMSB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcbi5ob21lX2Nhcm91c2Vse1xyXG4gICAgd2lkdGg6IDEwMCU7IFxyXG4gICAgaGVpZ2h0OiA2MDBweDsgXHJcbiAgICBtYXJnaW4tdG9wOiAtNDVweDtcclxuICAgIC8qIG1hcmdpbjogMCBhdXRvICovXHJcbn1cclxuXHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDo3MDBweCkge1xyXG4gICAgLmhvbWVfY2Fyb3VzZWx7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7IFxyXG4gICAgICAgIGhlaWdodDogNTAwcHg7IFxyXG4gICAgICAgIG1hcmdpbi10b3A6IC00NXB4O1xyXG4gICAgICAgIC8qIG1hcmdpbjogMCBhdXRvICovXHJcbiAgICB9XHJcbn1cclxuXHJcbi5zaWduYW5nZV93YXlmaW5kaW5nX2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgLyogbWFyZ2luLWxlZnQ6IDEwJTsgKi9cclxufVxyXG5cclxuLnNpZ193YXlmaW5fZGVzY3J7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMCU7XHJcbn1cclxuXHJcbi5zaWduYW5nZV93YXlmaW5kaW5nXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDgwJTtcclxufVxyXG5cclxuLnNpZ25hbmdlX3dheWZpbmRpbmdfMl9pbWd7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogODAlO1xyXG59XHJcblxyXG5cclxuLmNobmxfbGV0dGVyc3tcclxuICAgIHBhZGRpbmctdG9wOiAxMCU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogMTAlO1xyXG59XHJcblxyXG4uY2hubF9kZXNjcntcclxuICAgIHBhZGRpbmctbGVmdDogMTAlO1xyXG59XHJcblxyXG4uY2hhbm5lbF9sZXR0ZXJzXzFfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBtYXJnaW4tbGVmdDogMTUlO1xyXG4gICAgbWFyZ2luLXRvcDogLTglO1xyXG59XHJcblxyXG4uY2hhbm5lbF9sZXR0ZXJzXzJfaW1ne1xyXG4gICAgd2lkdGg6IDEwJTtcclxuICAgIGhlaWdodDogMjUlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDIwJTtcclxuICAgIG1hcmdpbi1yaWdodDogLTIwJTtcclxufVxyXG5cclxuLmNoYW5uZWxfbGV0dGVyc18zX2ltZ3tcclxuICAgIHdpZHRoOiAyMCU7XHJcbiAgICBoZWlnaHQ6IDQwJTtcclxuICAgIG1hcmdpbi10b3A6IDE1JTtcclxuICAgIG1hcmdpbi1sZWZ0OiAtMTAlO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAyNSU7XHJcbn1cclxuXHJcbi5jaGFubmVsX2xldHRlcnNfM19pbWdfbW9iaWxle1xyXG4gICAgd2lkdGg6IDYwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMiU7XHJcbiAgICBtYXJnaW4tbGVmdDogMTAlO1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAyNSU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogMTUlO1xyXG59XHJcblxyXG4vKiAuY2hubmVsX3R3b18yX2ltZ3N7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IC04MCU7XHJcbn0gKi9cclxuXHJcbi5jaGFubmVsX2xldHRlcnNfNF9pbWd7XHJcbiAgICB3aWR0aDogMjUlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbiAgICAvKiBtYXJnaW4tdG9wOiAtMzAlOyAqL1xyXG4gICAgbWFyZ2luLWxlZnQ6IDE1JTtcclxuICAgIG1hcmdpbi1yaWdodDogLTE0JTtcclxufVxyXG5cclxuLmNoYW5uZWxfbGV0dGVyc181X2ltZ3tcclxuICAgIHdpZHRoOiAyMCU7XHJcbiAgICBoZWlnaHQ6IDcwJTtcclxuICAgIC8qIG1hcmdpbi10b3A6IC0zMCU7ICovXHJcbiAgICAvKiBtYXJnaW4tbGVmdDogNSU7ICovXHJcbn1cclxuXHJcbi5ib3hfc2lnbnN7XHJcbiAgICAvKiBwYWRkaW5nLXRvcDogLTUlOyAqL1xyXG4gICAgLyogcGFkZGluZy1ib3R0b206IDMlOyAqL1xyXG59XHJcblxyXG4uYm94X3NpZ25zXzFfaW1ne1xyXG4gICAgd2lkdGg6IDUwJTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5ib3hfc2lnbnNfMl9pbWd7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiA1MCU7XHJcbiAgICBtYXJnaW4tbGVmdDogLTE2JTtcclxuICAgIG1hcmdpbi10b3A6IDEwJTtcclxufVxyXG5cclxuLmJveF9zaWduc18yX2ltZ19tb2JpbGV7XHJcbiAgICB3aWR0aDogOTAlO1xyXG4gICAgaGVpZ2h0OiA0MCU7XHJcbiAgICBtYXJnaW4tbGVmdDogMyU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IDYlO1xyXG4gICAgbWFyZ2luLXRvcDogMTAlO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDE1JTtcclxufVxyXG5cclxuLyogLnB5bG9uX3NpZ25ze1xyXG4gICAgaGVpZ2h0OiAxMDAlICFpbXBvcnRhbnQ7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDMlO1xyXG4gICAgcGFkZGluZy1yaWdodDogMyU7XHJcbn0gKi9cclxuXHJcblxyXG4uY29sX2ltZ3tcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgLyogd2lkdGg6IDcwJTsgKi9cclxuICAgIGhlaWdodDogODMlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDcwJTtcclxufVxyXG5cclxuLnB5bG9uc2lnbnNfMV9pbWd7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIG1hcmdpbi1sZWZ0OiA1JTtcclxuICAgIC8qIG1hcmdpbi1ib3R0b206IDA7ICovXHJcbiAgICAvKiBwb3NpdGlvbjogYWJzb2x1dGU7ICovXHJcbiAgICAvKiB6LWluZGV4OiAxOyAqL1xyXG59XHJcblxyXG4ucHlsb25zaWduc18xX2ltZ19tb2JpbGV7XHJcbiAgICB3aWR0aDogNTUlO1xyXG4gICAgaGVpZ2h0OiA0MyU7XHJcbiAgICBtYXJnaW4tbGVmdDogMjAlO1xyXG4gICAgLyogbWFyZ2luLWJvdHRvbTogMDsgKi9cclxuICAgIC8qIHBvc2l0aW9uOiBhYnNvbHV0ZTsgKi9cclxuICAgIC8qIHotaW5kZXg6IDE7ICovXHJcbn1cclxuXHJcbi5weWxvbnNpZ25zXzJfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDgzJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAxMiU7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IGF1dG87XHJcbiAgICBtYXJnaW4tdG9wOiBhdXRvO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5weWxvbnNpZ25zXzNfaW1ne1xyXG4gICAgd2lkdGg6IDcwJTtcclxuICAgIGhlaWdodDogMzAlO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDI1JTtcclxuICAgIHotaW5kZXg6IDE7XHJcbiAgICAvKiB0cmFuc2Zvcm06IHJvdGF0ZSg0NWRlZyk7ICovXHJcbiAgICByb3RhdGU6IGNhbGMoOTBkZWcpO1xyXG59XHJcblxyXG4ucHlsb25zaWduc180X2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiA3MCU7XHJcbiAgICAvKiBtYXJnaW4tbGVmdDogMjUlOyAqL1xyXG4gICAgei1pbmRleDogMTtcclxufVxyXG5cclxuLnB5bG9uX2RlY3J7XHJcbiAgICBwYWRkaW5nLXRvcDogNyU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogNSU7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDglO1xyXG59XHJcblxyXG4ubmVvbl9zaWduc19kZXNjcntcclxuICAgIC8qIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7ICovXHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyIDtcclxuICAgIHBhZGRpbmctdG9wOiA3JTtcclxuICAgIHBhZGRpbmctTEVGVDogNCU7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMCU7XHJcbn1cclxuXHJcbkBtZWRpYSAobWluLXdpZHRoOjE4MDBweCl7XHJcbiAgICAubmVvbl9zaWduc19kZXNjcntcclxuICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyIDtcclxuICAgICAgICBwYWRkaW5nLXRvcDogNSU7XHJcbiAgICAgICAgcGFkZGluZy1MRUZUOiA0JTtcclxuICAgICAgICBwYWRkaW5nLXJpZ2h0OiAxMCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi5uZW9uX3NpZ25ze1xyXG4gICAgbWFyZ2luLXRvcDogLTclO1xyXG59XHJcblxyXG4uYm94X3NpZ25zX2Rlc2Nye1xyXG4gICAgcGFkZGluZy10b3A6IDEwJTtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDUlO1xyXG59XHJcblxyXG4ubmVvbl9zaWduc18xX2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbn1cclxuXHJcbi5uZW9uX3NpZ25zXzFfaW1nX21vYmlsZXtcclxuICAgIHBhZGRpbmctdG9wOiAxNSU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogNDAlO1xyXG59XHJcblxyXG4uYm94X3NpZ25zX21haW57XHJcbiAgICBtYXJnaW4tdG9wOiAtMTIuNSUgIWltcG9ydGFudDtcclxufVxyXG5cclxuLmxpdF9zaWduc3tcclxuICAgIG1hcmdpbi10b3A6IC04JSAhaW1wb3J0YW50O1xyXG59XHJcblxyXG5cclxuLnB5bG9uX3NpZ25zLCAgLmNoZW5uYWxfbGV0dGVyc19tYWlue1xyXG4gICAgbWFyZ2luLXRvcDogLTkuOSU7XHJcbn1cclxuXHJcbi5saXRfc2lnbnNfZGVzY3J7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyIDtcclxuICAgIHBhZGRpbmctdG9wOiAzJTtcclxuICAgIHBhZGRpbmctbGVmdDogMTAlO1xyXG4gICAgcGFkZGluZy1yaWdodDogNCU7XHJcbn1cclxuXHJcbi5saXRfc2lnbnNfMV9pbWd7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogOTUlO1xyXG59XHJcblxyXG5cclxuLnNpZ25hZ2VkZXNje1xyXG4gICAgcGFkZGluZy1yaWdodDogMTAlO1xyXG59XHJcblxyXG4ud2F5ZmluZGluZ19zaWduc18xX2ltZ3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG59XHJcblxyXG4ud2F5ZmluZGluZ19zaWduc18yX2ltZ3tcclxuICAgIHdpZHRoOiA0MCU7XHJcbiAgICBoZWlnaHQ6IDExJTtcclxuICAgIG1hcmdpbi1sZWZ0OiA2MCU7XHJcbn1cclxuXHJcbi53YXlmaW5kaW5nX3NpZ25zXzRfaW1ne1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDExJTtcclxuICAgIG1hcmdpbi1sZWZ0OiAzMCU7XHJcbiAgICBtYXJnaW4tdG9wOiAxOCU7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbn1cclxuXHJcbi53YXlmaW5kaW5nX3NpZ25zXzNfaW1ne1xyXG4gICAgd2lkdGg6IDQwJTtcclxuICAgIGhlaWdodDogMjAlO1xyXG4gICAgbWFyZ2luLXRvcDogMiU7XHJcbiAgICBtYXJnaW4tbGVmdDogNjAlO1xyXG59XHJcblxyXG5cclxuLmNlbnRlcl9zZWN0aW9ue1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl8xe1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXJnaW4tdG9wOiAtMTIlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fMntcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTI3JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uXzN7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIG1hcmdpbi10b3A6IDAlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fNXtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTE4JTtcclxufVxyXG5cclxuLmNlbnRlcl9zZWN0aW9uXzZ7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIG1hcmdpbi10b3A6IC0yLjUlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fN3tcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogLTAlO1xyXG59XHJcblxyXG5cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGV7XHJcbiAgICBtYXJnaW4tdG9wOiA3NCUgIWltcG9ydGFudDtcclxufVxyXG5cclxuXHJcbi5jZW50ZXJfc2VjdGlvbl9tb2JpbGVfMXtcclxuICAgIG1hcmdpbi10b3A6IDUlO1xyXG59XHJcblxyXG4uY2VudGVyX3NlY3Rpb25fbW9iaWxlXzEye1xyXG4gICAgbWFyZ2luLXRvcDogMTIlO1xyXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](ServiceSecondComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-service-second',
                templateUrl: './service-second.component.html',
                styleUrls: ['./service-second.component.css']
            }]
    }], function () { return []; }, null); })();


/***/ }),

/***/ "vY5A":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _components_home_home_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/home/home.component */ "BuFo");
/* harmony import */ var _components_service_service_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/service/service.component */ "eCsK");
/* harmony import */ var _components_service_second_service_second_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/service-second/service-second.component */ "pYTw");
/* harmony import */ var _components_digital_marketing_digital_marketing_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/digital-marketing/digital-marketing.component */ "LiFY");
/* harmony import */ var _components_print_media_print_media_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/print-media/print-media.component */ "IlQg");
/* harmony import */ var _components_about_about_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/about/about.component */ "+DhY");
/* harmony import */ var _components_contact_contact_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/contact/contact.component */ "G2Gn");











const routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: _components_home_home_component__WEBPACK_IMPORTED_MODULE_2__["HomeComponent"] },
    { path: 'graphic-design', component: _components_service_service_component__WEBPACK_IMPORTED_MODULE_3__["ServiceComponent"] },
    { path: 'signage-wayfinding', component: _components_service_second_service_second_component__WEBPACK_IMPORTED_MODULE_4__["ServiceSecondComponent"] },
    { path: 'digital-marketing', component: _components_digital_marketing_digital_marketing_component__WEBPACK_IMPORTED_MODULE_5__["DigitalMarketingComponent"] },
    { path: 'print-media', component: _components_print_media_print_media_component__WEBPACK_IMPORTED_MODULE_6__["PrintMediaComponent"] },
    { path: 'about', component: _components_about_about_component__WEBPACK_IMPORTED_MODULE_7__["AboutComponent"] },
    { path: 'contact', component: _components_contact_contact_component__WEBPACK_IMPORTED_MODULE_8__["ContactComponent"] },
];
class AppRoutingModule {
}
AppRoutingModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: AppRoutingModule });
AppRoutingModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function AppRoutingModule_Factory(t) { return new (t || AppRoutingModule)(); }, imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](AppRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] }); })();
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppRoutingModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)],
                exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "yswu":
/*!*************************************************************!*\
  !*** ./src/app/components/parts/header/header.component.ts ***!
  \*************************************************************/
/*! exports provided: HeaderComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeaderComponent", function() { return HeaderComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");



class HeaderComponent {
    constructor(router) {
        this.router = router;
    }
    ngOnInit() {
        if (!localStorage.getItem('foo')) {
            localStorage.setItem('foo', 'no reload');
            location.reload();
        }
        else {
            localStorage.removeItem('foo');
        }
    }
}
HeaderComponent.ɵfac = function HeaderComponent_Factory(t) { return new (t || HeaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__["Router"])); };
HeaderComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: HeaderComponent, selectors: [["app-header"]], decls: 60, vars: 0, consts: [["id", "myTopnav1", 1, "topnav1", "mobile_menu1"], ["routerLink", "", 1, "navbar-brand1"], ["src", "assets/images/Microprint Logo.png", "alt", "image", "width", "200", 1, "active1"], ["routerLink", ""], ["routerLink", "/about"], [1, "dropdown1"], [1, "dropbtn1"], [1, "fa", "fa-caret-down"], [1, "dropdown-content1"], ["routerLink", "/graphic-design"], ["routerLink", "/print-media"], ["routerLink", "/signage-wayfinding"], ["routerLink", "/digital-marketing"], ["routerLink", "/contact"], ["href", "javascript:void(0);", "onclick", "myFunction()", 1, "icon", 2, "font-size", "45px"], [1, "main_header_area", "pc_menu"], ["id", "header_menu", 1, "header_menu"], [1, "navbar", "navbar-default"], [1, "container-fluid"], [1, "navbar-flex", "d-flex", "align-items-center", "justify-content-center", "pb-3", "pt-3"], [1, "navbar-header", "weblogo", 2, "margin-right", "550px"], ["routerLink", "", 1, "navbar-brand"], ["src", "assets/images/Microprint Logo.png", "alt", "image", "width", "190"], ["id", "bs-example-navbar-collapse-1", 1, "navbar-collapse1", "d-flex", "align-items-center", "second_section"], ["id", "responsive-menu", 1, "nav", "navbar-nav"], [1, "dropdown", "submenu", "active"], ["routerLink", "", 1, "dropdown-toggle", "menu", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], [1, "menu"], ["routerLink", "/about", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], [1, "submenu", "dropdown", "menu"], ["data-toggle", "dropdown", "role", "button", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", "font-weight-bold", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], [1, "dropdown-menu"], [1, "submenu", "dropdown"], ["routerLink", "/graphic-design", "data-toggle", "dropdown", "role", "button", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], ["routerLink", "/print-media", "data-toggle", "dropdown", "role", "button", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], ["routerLink", "/signage-wayfinding", "data-toggle", "dropdown", "role", "button", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], ["routerLink", "/digital-marketing", "data-toggle", "dropdown", "role", "button", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], ["routerLink", "/contact", 2, "color", "black", "font-weight", "700", "font-size", "25px", "font-family", "'bolds',sans-serif !important"], [1, "register-login", "d-flex", "align-items-center"]], template: function HeaderComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "a", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "img", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "a", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "HOME");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "a", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "ABOUT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "button", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "SERVICES ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "i", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "a", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "a", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "a", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Signage & Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "a", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, "Digital Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "a", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "CONTACT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "a", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "\u2630");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "header", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "nav", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "a", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](31, "img", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "ul", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "li", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "a", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Home ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "li", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "a", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, "About");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "li", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "a", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, "Services");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "ul", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "li", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](45, "a", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "Graphic Design");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "li", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "a", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](49, "Print Media");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "li", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](51, "a", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](52, "Signage & Wayfinding");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](53, "li", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "a", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](55, "Digital Marketing");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "li", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](57, "a", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](58, "Contact");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](59, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterLinkWithHref"]], styles: ["@font-face {\r\n    font-family: 'lights';\r\n    src: local(\"assets/fonts/new/FUTURA45LIGHT.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'bolds';\r\n    src: local(\"assets/fonts/new/FUTURA75BOLD.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mediums';\r\n    src: local(\"assets/fonts/new/FUTURA65MEDIUM.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'regular';\r\n    src: local(\"assets/fonts/new/FUTURA55REGULAR.TTF\");\r\n}\r\n\r\n@font-face {\r\n    font-family: 'mermaid';\r\n    src: local(\"assets/fonts/new/Mermaid1001.ttf\");\r\n}\r\n\r\n.top_service_fontmedium[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\np[_ngcontent-%COMP%] {\r\n    font-family: 'lights';\r\n}\r\n\r\nh2[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh3[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh4[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh5[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh6[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\nh1[_ngcontent-%COMP%] {\r\n    font-family: 'bolds';\r\n}\r\n\r\n.mobile_menu1[_ngcontent-%COMP%] {\r\n    display: none !important;\r\n}\r\n\r\n.pc_menu[_ngcontent-%COMP%] {\r\n    display: block !important;\r\n}\r\n\r\n@media (max-width:700px) {\r\n    .mobile_menu1[_ngcontent-%COMP%] {\r\n        display: block !important;\r\n    }\r\n\r\n    .pc_menu[_ngcontent-%COMP%] {\r\n        display: none !important;\r\n    }\r\n\r\n\r\n}\r\n\r\n@media (max-width:1330px) {\r\n    .second_section[_ngcontent-%COMP%] {\r\n        margin-left: -5%;\r\n    }\r\n\r\n}\r\n\r\n.navbar-flex[_ngcontent-%COMP%] {\r\n    width: 100% !important;\r\n}\r\n\r\n.second_section[_ngcontent-%COMP%] {\r\n    margin-left: 17%;\r\n}\r\n\r\n@media (min-width:1800px) {\r\n    .second_section[_ngcontent-%COMP%] {\r\n        margin-left: 30%;\r\n    }\r\n\r\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9wYXJ0cy9oZWFkZXIvaGVhZGVyLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxxQkFBcUI7SUFDckIsZ0RBQWdEO0FBQ3BEOztBQUVBO0lBQ0ksb0JBQW9CO0lBQ3BCLCtDQUErQztBQUNuRDs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixpREFBaUQ7QUFDckQ7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsa0RBQWtEO0FBQ3REOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLDhDQUE4QztBQUNsRDs7QUFFQTtJQUNJLHFCQUFxQjtBQUN6Qjs7QUFHQTtJQUNJLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLG9CQUFvQjtBQUN4Qjs7QUFJQTtJQUNJLHdCQUF3QjtBQUM1Qjs7QUFFQTtJQUNJLHlCQUF5QjtBQUM3Qjs7QUFFQTtJQUNJO1FBQ0kseUJBQXlCO0lBQzdCOztJQUVBO1FBQ0ksd0JBQXdCO0lBQzVCOzs7QUFHSjs7QUFFQTtJQUNJO1FBQ0ksZ0JBQWdCO0lBQ3BCOztBQUVKOztBQUVBO0lBQ0ksc0JBQXNCO0FBQzFCOztBQUVBO0lBQ0ksZ0JBQWdCO0FBQ3BCOztBQUlBO0lBQ0k7UUFDSSxnQkFBZ0I7SUFDcEI7O0FBRUoiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL3BhcnRzL2hlYWRlci9oZWFkZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG4gICAgc3JjOiBsb2NhbChcImFzc2V0cy9mb250cy9uZXcvRlVUVVJBNDVMSUdIVC5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE3NUJPTEQuVFRGXCIpO1xyXG59XHJcblxyXG5AZm9udC1mYWNlIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnbWVkaXVtcyc7XHJcbiAgICBzcmM6IGxvY2FsKFwiYXNzZXRzL2ZvbnRzL25ldy9GVVRVUkE2NU1FRElVTS5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdyZWd1bGFyJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L0ZVVFVSQTU1UkVHVUxBUi5UVEZcIik7XHJcbn1cclxuXHJcbkBmb250LWZhY2Uge1xyXG4gICAgZm9udC1mYW1pbHk6ICdtZXJtYWlkJztcclxuICAgIHNyYzogbG9jYWwoXCJhc3NldHMvZm9udHMvbmV3L01lcm1haWQxMDAxLnR0ZlwiKTtcclxufVxyXG5cclxuLnRvcF9zZXJ2aWNlX2ZvbnRtZWRpdW0ge1xyXG4gICAgZm9udC1mYW1pbHk6ICdsaWdodHMnO1xyXG59XHJcblxyXG5cclxucCB7XHJcbiAgICBmb250LWZhbWlseTogJ2xpZ2h0cyc7XHJcbn1cclxuXHJcbmgyIHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oMyB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDQge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcbmg1IHtcclxuICAgIGZvbnQtZmFtaWx5OiAnYm9sZHMnO1xyXG59XHJcblxyXG5oNiB7XHJcbiAgICBmb250LWZhbWlseTogJ2JvbGRzJztcclxufVxyXG5cclxuaDEge1xyXG4gICAgZm9udC1mYW1pbHk6ICdib2xkcyc7XHJcbn1cclxuXHJcblxyXG5cclxuLm1vYmlsZV9tZW51MSB7XHJcbiAgICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5wY19tZW51IHtcclxuICAgIGRpc3BsYXk6IGJsb2NrICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KSB7XHJcbiAgICAubW9iaWxlX21lbnUxIHtcclxuICAgICAgICBkaXNwbGF5OiBibG9jayAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG5cclxuICAgIC5wY19tZW51IHtcclxuICAgICAgICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcblxyXG5cclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6MTMzMHB4KSB7XHJcbiAgICAuc2Vjb25kX3NlY3Rpb24ge1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAtNSU7XHJcbiAgICB9XHJcblxyXG59XHJcblxyXG4ubmF2YmFyLWZsZXgge1xyXG4gICAgd2lkdGg6IDEwMCUgIWltcG9ydGFudDtcclxufVxyXG5cclxuLnNlY29uZF9zZWN0aW9uIHtcclxuICAgIG1hcmdpbi1sZWZ0OiAxNyU7XHJcbn1cclxuXHJcblxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6MTgwMHB4KSB7XHJcbiAgICAuc2Vjb25kX3NlY3Rpb24ge1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiAzMCU7XHJcbiAgICB9XHJcblxyXG59Il19 */"] });
/*@__PURE__*/ (function () { _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](HeaderComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-header',
                templateUrl: './header.component.html',
                styleUrls: ['./header.component.css']
            }]
    }], function () { return [{ type: _angular_router__WEBPACK_IMPORTED_MODULE_1__["Router"] }]; }, null); })();


/***/ }),

/***/ "zUnb":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ "AytR");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "ZAI4");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["platformBrowser"]().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(err => console.error(err));


/***/ }),

/***/ "zn8P":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "zn8P";

/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map