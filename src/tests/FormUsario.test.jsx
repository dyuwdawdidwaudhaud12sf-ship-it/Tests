import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";

describe('FormUsuario componente', () => {

    let button;
    let textF;
    let cabecera;
    beforeEach(() => {
        render(<FormUsuario />);
        cabecera = screen.getByText('Rellena el formulario');
        textF = screen.getByRole('textbox');
        button = screen.getByRole('button', { name: 'Submit' });
    });

    it('button se encuentra en el documento', () => {
        expect(button).toBeInTheDocument();
    });

    it('texfield se encuentra en el documento', () => {
        expect(textF).toBeInTheDocument();
    });

    it('cabecera se encuentra en el documento', () => {
        expect(cabecera).toBeInTheDocument();
    });

    it('comprobar si al escribir un nombre y el botón es clickeado. el nombre se borra', async () => {


        const user = userEvent.setup()
        await user.clear(textF);
        await user.type(textF, "roberto");
        await user.click(button);
        expect(textF.value).toBe('')
    });
});



