import { Notify } from 'quasar';

const LEPMain = {
    ShowError(message: string) : void {
        Notify.create({
            color: 'negative',
            message: message,
            icon: 'error',
            position: 'bottom-right',
            timeout: 2000,
        });
        console.log(`LEPMain, Method: ShowInfo. Message: ${message}`);
    },

    ShowInfo(message: string): void {
        Notify.create({
            color: 'positive', // Custom class for additional styling
            message: message,
            icon: 'info',
            position: 'bottom-right',
            timeout: 2000,
        });
        console.log(`LEPMain, Method: ShowInfo. Message: ${message}`);
    },

    ShowCustom(message: string, customIcon: string, customClass: string): void {
        Notify.create({
            classes: customClass, // Custom class for additional styling
            message: message,
            icon: customIcon,
            position: 'bottom-right',
            timeout: 3000,
        });
        console.log(`LEPMain, Method: ShowInfo. Message: ${message}`);
    },
}

export { LEPMain };