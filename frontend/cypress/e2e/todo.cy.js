describe('R8 - Todo functionality', () => {

  let uid
  let name
  let email

  before(function () {
    cy.fixture('user.json')
      .then((user) => {
        cy.request({
          method: 'POST',
          url: 'http://localhost:5001/users/create',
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
    cy.visit('http://localhost:3000')

    cy.contains('div', 'Email Address')
      .find('input[type=text]')
      .type(email)

    cy.get('form').submit()

    cy.get('#title').type('Test task')
    cy.get('#url').type('dQw4w9WgXcQ')

    cy.get('input[value="Create new Task"]')
      .click()

    cy.contains('Test task').click()
  })

  after(function () {
    cy.request({
      method: 'DELETE',
      url: `http://localhost:5001/users/${uid}`
    })
  })

  it('R8UC1 - add todo with empty description', () => {

    cy.get('input[value="Add"]')
      .should('be.disabled')
  })

  it('R8UC1 - add todo with valid description', () => {

    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type('Test todo')

    cy.get('input[value="Add"]').click()

    cy.get('.todo-item')
      .should('contain.text', 'Test todo')
  })

  it('R8UC2 - toggle todo active → done', () => {

    cy.get('.checker')
        .first()
        .as('todo')

    cy.get('@todo').click()

    cy.get('@todo')
        .should('have.class', 'checked')
    })

  it('R8UC2 - toggle todo done → active', () => {

    cy.get('.checker')
      .first()
      .click()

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

    cy.get('.todo-item')
        .should('not.contain.text', 'Todo to delete')
    })
})