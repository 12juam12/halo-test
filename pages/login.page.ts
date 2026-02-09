import BasePage from './base.page';

class LoginPage extends BasePage {
    private selectors = {
        loginLink: 'a[data-link-id="login"]',
        emailInput: '#user_id',
        continueButton: 'button[type="submit"]',
        googleAuthButton: 'button[aria-labelledby="totp-content"]',
        totpFirstInput: 'input[data-andes-codeinput-input][autofocus]',
        confirmCodeButton: 'button.validation-form__button--submit',
        userMenu: 'a.nav-header-user-myml',
        username: 'span.nav-header-username'
    };

    get loginLink() {
        return $(this.selectors.loginLink);
    }

    get emailInput() {
        return $(this.selectors.emailInput);
    }

    get continueButton() {
        return $(this.selectors.continueButton);
    }

    get googleAuthButton() {
        return $(this.selectors.googleAuthButton);
    }

    get totpFirstInput() {
        return $(this.selectors.totpFirstInput);
    }

    get confirmCodeButton() {
        return $(this.selectors.confirmCodeButton);
    }

    get userMenu() {
        return $(this.selectors.userMenu);
    }

    get username() {
        return $(this.selectors.username);
    }
}

export default new LoginPage();
