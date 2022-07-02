#!/usr/bin/env node
// executes with node by default

// imports
const fs = require("fs");
const path = require("path");
const csv = require("csv-stringify/sync");

// fixed values
const config = {
  json: path.resolve(__dirname, "khang.json"),
  csv: path.resolve(__dirname, "khang.csv"),
};

function parseJSON(filename) {
  const buffer = fs.readFileSync(filename);
  return JSON.parse(buffer);
}

function stringifyCSV(data) {
  const result = csv.stringify(
    data.timestamps,
    { quote: true, columns: ["action", "date", "time", "file"] },
    (err, records) => {
      if (err) {
        throw new Error(err);
      }
      return records;
    }
  );
  return result;
}

class Data {
  constructor(filename) {
    const data = parseJSON(filename);
    this.timestamps = data["timestamps"] || [];
    this.title = data["title"] || "";
    this.description = data["title"] || "";
    this.schema = data["schema"] || "";
  }
  export = () => ({
    schema: this.schema,
    title: this.title,
    description: this.description,
    timestamps: this.timestamps,
  });
  check() {
    return ["json", "csv"].includes(dataType);
  }
  stringify(dataType) {
    if (!this.check) return;
    const data = this.export();
    if (dataType === "json") {
      return JSON.stringify(data, null, 2);
    }
    if (dataType === "csv") {
      return stringifyCSV(data);
    }
  }
  print(dataType) {
    if (!this.check) return;
    const output = this.stringify(dataType);
    console.log(output);
  }
  save(dataType) {
    if (!this.check) return;
    const data = this.stringify(dataType);
    fs.writeFileSync(config[dataType], data);
  }
}

const data = new Data(config.json);

data.save("json");
//
// data.print("csv");
