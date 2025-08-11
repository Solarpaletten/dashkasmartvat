// Добавить в конец transferToMainDeclaration() в 1vat_input_form.html

transferToMainDeclaration() {
    this.updateTotals();

    // Подготавливаем данные для передачи
    const transferData = {
        field10: 0,
        field40a: 0,
        field40b: 0,
        field41a: parseFloat(document.getElementById('total41a').textContent),
        field41b: 0,
        field43: 0,
        field81a: parseFloat(document.getElementById('total81a').textContent),
        field81b: parseFloat(document.getElementById('total81b').textContent),
        field89a: 0,
        field89b: 0,
        field66: this.getFieldValue('field66'),
        field62: this.getFieldValue('field62'),
        field67: this.getFieldValue('field67')
    };

    // Проверяем, открыта ли форма из основного окна
    if (window.opener && !window.opener.closed) {
        // Отправляем данные в основное окно
        window.opener.postMessage({
            type: 'VAT_DATA_TRANSFER',
            data: transferData
        }, '*');
        
        // Показываем уведомление об успешной передаче
        alert('✅ Данные успешно переданы в основную декларацию!');
        
        // Закрываем окно (опционально)
        const closeWindow = confirm('Закрыть окно ввода данных?');
        if (closeWindow) {
            window.close();
        }
    } else {
        // Если окно открыто напрямую, показываем код
        this.showIntegrationCode(transferData);
    }
}

showIntegrationCode(transferData) {
    // Существующая логика показа кода...
    const integrationCode = `
// Автоматическое заполнение SmartVat Declaration
const vatData = ${JSON.stringify(transferData, null, 2)};

Object.entries(vatData).forEach(([fieldId, value]) => {
    const element = document.getElementById(fieldId);
    if (element) {
        element.value = value.toFixed(2);
    }
});

if (typeof calculateTax === 'function') {
    calculateTax();
}

console.log('✅ Данные из презентационной формы загружены!');
    `;

    // Показываем окно с кодом...
}