module.exports = {
  default: {
    require: ['step-definitions/**/*.js'],
    format: ['progress', 'html:test-results/cucumber-report.html'],
    paths: ['features/**/*.feature'],
    parallel: 2
  }
};