import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { credentials } from '../data/testData';
import { employee } from '../data/EmployeeData';

test.describe('PIM - Core HR Flow ', () => {

  test('Add a new employee successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);
    const addEmployeePage = new AddEmployeePage(page);
    const employeeListPage = new EmployeeListPage(page);

    // Step 1: Login as Admin
    await loginPage.navigate();
    await loginPage.login(
      credentials.admin.username,
      credentials.admin.password
    );

    // Step 2: Navigate to PIM → Add Employee
    await pimPage.navigateToAddEmployee();

    // Step 3: Add employee
    await addEmployeePage.addEmployee(
      employee.firstName,
      employee.lastName
    );
  await addEmployeePage.page.pause(); // Wait for 2 seconds to ensure the employee is added

    // Step 5: Verify employee appears in employee list
    await employeeListPage.searchEmployee(
      `${employee.firstName} ${employee.lastName}`
    );
    await employeeListPage.verifyEmployeeVisible(
      `${employee.firstName} ${employee.lastName}`
    );
  });

});
