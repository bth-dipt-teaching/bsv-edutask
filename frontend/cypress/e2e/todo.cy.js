describe('R8 - Todo functionality', () => {

  let uid
  let name
  let email

  before(function () {
    // skapa testuser via backend
    cy.fixture('user.json')
      .then((user) => {
        cy.request({
          method: 'POST',
          url: 'http://localhost:5000/users/create',
          form: true,
          body: user
        }).then((response) => {
          uid = response.body._id.$oid
          name = user.firstName + ' ' + user.lastName
          email = user.email
        })
      })
  })

  beforeEach(function () {
    // 1. starta app
    cy.visit('http://localhost:3000')

    // 2. login
    cy.contains('div', 'Email Address')
      .find('input[type=text]')
      .type(email)

    cy.get('form').submit()

    // 3. skapa task
    cy.get('#title')
      .type('Test task')

    cy.get('#url')
      .type('dQw4w9WgXcQ')

    cy.get('input[value="Create new Task"]')
      .click()

    // 4. öppna task detail (popup)
    cy.contains('Test task')
      .click()
  })

  after(function () {
    // cleanup user
    cy.request({
      method: 'DELETE',
      url: `http://localhost:5000/users/${uid}`
    })
  })

  // =========================
  // TEST CASES (R8)
  // =========================

  it('R8UC1 - add todo with empty description', () => {

    cy.get('input[value="Add"]')
      .should('be.disabled')
  })

  it('R8UC1 - add todo with valid description', () => {

    // 1. skriv todo
    cy.get('input[type=text]')
    .last()
    .type('Test test')

    // 2. klicka Add
    cy.get('input[value="Add"]')
    .click()

    // 3. kontrollera
    cy.get('.todo-item')
    .should('contain.text', 'Test test')
  })

  it('R8UC2 - toggle todo active → done', () => {

    cy.get('.checker')
    .first()
    .click()

    cy.get('.checker')
    .first()
    .should('have.class', 'checked')
  })

  it('R8UC2 - toggle todo done → active', () => {

    // from active to done
    cy.get('.checker')
    .first()
    .click()

    // from done to active
    cy.get('.checker')
    .first()
    .click()

    cy.get('.checker')
    .first()
    .should('have.class', 'unchecked')
  })

  it('R8UC3 - delete todo', () => {

    cy.get('.remover')
    .first()
    .click()

    cy.get('.todo-list')
    .should('not.contain.text', 'Watch video')
  })
})