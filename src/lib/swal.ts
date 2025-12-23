import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export const toast = {
    success: (title: string) => {
        MySwal.fire({
            title,
            icon: 'success',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
    },
    error: (title: string) => {
        MySwal.fire({
            title,
            icon: 'error',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
    },
};

export const confirm = async (title: string, text: string) => {
    const result = await MySwal.fire({
        title,
        text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#16a34a', // green-600
        cancelButtonColor: '#dc2626', // red-600
        confirmButtonText: 'Yes, proceed!',
    });
    return result.isConfirmed;
};

export default MySwal;
