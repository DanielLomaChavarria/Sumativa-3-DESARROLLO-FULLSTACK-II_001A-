import { FormControl, FormGroup } from '@angular/forms';
import { calcularEdad, calcularTotal, claveSegura, clavesCoinciden, cumpleClave, edadMinima13, tieneStock } from './validadores';
/** Pruebas automáticas Jasmine de reglas críticas: contraseña, edad, stock y totales. */
describe('Pandiwi 3D: validaciones y cálculos (Sumativa 2)', () => {
  it('Prueba 1: acepta clave de 6 a 18 caracteres con mayúscula, número y símbolo', () => {
    expect(cumpleClave('Cliente123!')).toBeTrue();
    expect(claveSegura(new FormControl('Cliente123!'))).toBeNull();
  });
  it('Prueba 2: rechaza claves sin mayúsculas o sin número o demasiado cortas', () => {
    expect(cumpleClave('cliente123!')).toBeFalse();
    expect(cumpleClave('ClienteABC!')).toBeFalse();
    expect(cumpleClave('C1!')).toBeFalse();
    expect(cumpleClave('Cliente123456789012345!')).toBeFalse();
  });
  it('Prueba 3: acepta 13 años cumplidos y rechaza menores e inválidos', () => {
    const hoy=new Date(2026,10,30);
    expect(calcularEdad('2013-11-30',hoy)).toBe(13);
    expect(calcularEdad('2013-12-01',hoy)).toBe(12);
    expect(calcularEdad('2015-02-30',hoy)).toBe(-1);
    expect(edadMinima13(new FormControl('2020-01-01'))).toEqual({edadMinima:true});
  });
  it('Prueba 4: valida correctamente la coincidencia de las contraseñas', () => {
    const form=new FormGroup({clave:new FormControl('Cliente123!'),repetir:new FormControl('Otra123!')});
    expect(clavesCoinciden(form)).toEqual({clavesDistintas:true});
    form.controls.repetir.setValue('Cliente123!');
    expect(clavesCoinciden(form)).toBeNull();
  });
  it('Prueba 5: no permite vender sin stock o cantidades negativas', () => {
    expect(tieneStock(5,2)).toBeTrue();
    expect(tieneStock(0,1)).toBeFalse();
    expect(tieneStock(5,-1)).toBeFalse();
    expect(tieneStock(1,2)).toBeFalse();
  });
  it('Prueba 6: calcula el total de una compra de varios artículos', () => {
    expect(calcularTotal([{precio:9900,cantidad:2},{precio:3500,cantidad:1}])).toBe(23300);
    expect(calcularTotal([])).toBe(0);
  });
});
