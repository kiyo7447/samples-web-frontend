"use strict";
//backbone.localStorage.jsには型定義がないため、anyとして取り出す
const LocalStorage = Backbone.LocalStorage;
class ModelBase extends Backbone.Model {
    defaults() {
        console.log("ModelBase.defaults");
        return {
            testbase: "ModelBase test data"
        };
    }
    //optionsには、コレクションから作るときのcollectionやvalidateが入る。親に渡さないと、保存や検証が正しく動かない
    constructor(attributes, options) {
        console.log("ModelBase.constructor1");
        super(attributes, options);
        console.log("ModelBase.constructor2");
    }
    initialize(model) {
        console.log("ModelBase.initialize1");
        //
        console.log("ModelBase.initialize2");
    }
    baseMethod(msg) {
        return msg + ":base ok";
    }
}
class ModelCommon extends ModelBase {
    defaults() {
        console.log("ModelCommon.defaults");
        return _.defaults({
            testcommon: "ModelCommon test data"
        }, _.result(ModelBase.prototype, "defaults"));
    }
    constructor(attributes, options) {
        console.log("ModelCommon.constructor1");
        super(attributes, options);
        console.log("ModelCommon.constructor2");
    }
    initialize(model) {
        console.log("ModelCommon.initialize1");
        super.initialize(model);
        console.log("ModelCommon.initialize2");
    }
    commonMethod(msg) {
        return msg + ":common ok";
    }
}
//Backbone.Modelを継承したAddressクラスを定義
class Address extends ModelCommon {
    //デフォルト値
    defaults() {
        console.log("Address.defaults");
        //親の値は使わない
        //return {
        //	name: "",
        //	test: "Address test data"
        //};
        //サイト通りにやったが継承はしない
        //http://tsmd.hateblo.jp/entry/2013/03/21/183311
        return _.defaults({
            name: "",
            test: "Address test data"
        }, _.result(ModelCommon.prototype, "defaults"));
    }
    //初期化
    constructor(attributes, options) {
        console.log("Address.constructor1");
        super(attributes, options);
        if (!this.get("name")) {
            this.set({ name: this.defaults().name });
        }
        console.log("model name:" + this.get("name"));
        console.log("model test:" + this.get("test"));
        console.log("model testbase:" + this.get("testbase"));
        console.log("model testcommon:" + this.get("testcommon"));
        console.log("Address.constructor2");
    }
    initialize(model) {
        console.log("Address.initialize1");
        super.initialize(model);
        console.log("Address.initialize2");
    }
    //バリデーション
    //http://qiita.com/yuku_t/items/cdffdff4ddb74747be7e
    validate(attributes) {
        const errors = [];
        const name = attributes.name;
        if (!name || name === this.defaults().name) {
            //return "Error!";
            errors.push({ attr: "name", message: "入力値が空です。" });
        }
        if (errors.length)
            return errors;
    }
}
const STORAGE_KEY = "addressbook-sample";
//
class AddressCollection extends Backbone.Collection {
    model = Address;
    //addressbook-sampleというキーでlocalStorageを使う
    localStorage = new LocalStorage(STORAGE_KEY);
    //保存されているIDの一覧を読み直す。
    //一覧は最初に読んだものが使われ続けるため、そのまま書き込むと、ほかのタブが追加したデータが一覧から消える
    reopen() {
        this.localStorage = new LocalStorage(STORAGE_KEY);
    }
    //保存されている内容を読み直して、画面に反映する
    reload() {
        this.reopen();
        this.fetch({ reset: true });
    }
    //保存されている名前を返す。ないときはundefinedを返す
    storedName(address) {
        return this.localStorage.find(address)?.name;
    }
    //追加に失敗したとき、IDの一覧に入らなかったデータが残ることがあるため、消す
    discard(address) {
        this.reopen();
        if (!_.contains(this.localStorage.records, String(address.id))) {
            window.localStorage.removeItem(`${STORAGE_KEY}-${address.id}`);
        }
    }
}
const g_Addresses = new AddressCollection();
//ほかのタブが保存すると、storageイベントが届く（保存したタブ自身には届かない）
//keyは、localStorage全体が消されたときだけnullになる
window.addEventListener("storage", (e) => {
    if (e.key === null || e.key.startsWith(STORAGE_KEY)) {
        g_Addresses.reload();
    }
});
//エラーメッセージを表示する。空の配列を渡すと消える。
//#msgはAddressViewの要素（li）の外にあるため、this.$("#msg")では見つからず、$("#msg")で探す。
function showMessage(errors) {
    $("#msg").text(_.pluck(errors, "message").join(" "));
}
function showError(message) {
    showMessage([{ attr: "", message }]);
}
class AddressView extends Backbone.View {
    constructor(options) {
        //Backbone.Viewは、コンストラクターの中で要素の作成とイベントの登録を行う。
        //super()より前にthisは使えないため、オプションとして渡す。
        super(_.extend({
            tagName: "li",
            events: {
                "dblclick label.name": "_rename",
                "click button.delete": "_clear"
            }
        }, options));
        //listenToで登録すると、remove()のときに自動で解除される
        this.listenTo(this.model, "change", this._render);
        this.listenTo(this.model, "destroy", this.remove);
        this.listenTo(this.model, "invalid", this._renderMessage);
    }
    _render() {
        //名前はtext()で入れる。HTMLとして解釈されないため、タグを入力されても安全
        const name = $('<label class="name"></label>').text(this.model.get("name"));
        const button = $('<button class="delete">Delete</button>');
        this.$el.empty().append(name).append(button);
        return this;
    }
    //検証に失敗したとき（invalidイベント）に呼ばれる
    _renderMessage(model, errors) {
        showMessage(errors);
    }
    _rename() {
        const oldName = this.model.get("name");
        const newName = window.prompt("新しい名前を入力してください。", oldName);
        //キャンセルするとnullが返る
        if (newName === null)
            return;
        showMessage([]);
        //入力を待つ間に、ほかのタブが変更しているかもしれない。気付かずに上書きしないように、保存されている値と比べる
        const storedName = g_Addresses.storedName(this.model);
        if (storedName !== oldName) {
            g_Addresses.reload();
            showError(storedName === undefined
                ? "ほかのタブで削除されたため、変更できませんでした。"
                : "ほかのタブで変更されたため、保存しませんでした。内容を確認して、やり直してください。");
            return;
        }
        //saveはvalidateを呼び、失敗すると保存せずにfalseを返す
        //wait: trueを付けると、保存に成功してから画面の名前が変わる
        g_Addresses.reopen();
        this.model.save({ name: newName }, {
            wait: true,
            error: () => showError("保存できませんでした。変更する前の名前に戻しました。")
        });
    }
    _clear() {
        showMessage([]);
        g_Addresses.reopen();
        this.model.destroy({
            wait: true,
            error: () => showError("削除できませんでした。")
        });
    }
}
class AppView extends Backbone.View {
    input;
    constructor(options) {
        super(_.extend({
            el: "#app",
            events: {
                "keydown #new-address": "_keyDown",
                "click #delete-all": "_deleteAll"
            }
        }, options));
        this.input = this.$("#new-address");
        this.listenTo(g_Addresses, "add", this._add);
        this.listenTo(g_Addresses, "reset", this._addAll);
        this.listenTo(g_Addresses, "invalid", (_collection, errors) => showMessage(errors));
        g_Addresses.fetch();
    }
    _add(address) {
        const view = new AddressView({ model: address });
        this.$("#list").append(view._render().el);
    }
    _addAll() {
        this.$("#list").empty();
        g_Addresses.each((address) => this._add(address));
    }
    _keyDown(e) {
        //日本語入力の確定に使ったEnterキーは無視する
        if (e.key === "Enter" && !e.originalEvent?.isComposing) {
            //Enterキーが押されたらモデルを追加する
            //createは既定では検証しないため、validateを指定する
            //wait: trueを付けると、保存に成功してから一覧に加わる。入力欄も、保存に成功したときだけ消す
            showMessage([]);
            g_Addresses.reopen();
            g_Addresses.create({ name: this.input.val() }, {
                validate: true,
                wait: true,
                success: () => { this.input.val(""); },
                error: (address) => {
                    g_Addresses.discard(address);
                    showError("保存できませんでした。ブラウザーの保存領域に空きがあるか確認してください。");
                }
            });
        }
    }
    _deleteAll() {
        //destroyするとコレクションからも消えるため、複製してから順に消す
        showMessage([]);
        g_Addresses.reopen();
        const failed = [];
        g_Addresses.toArray().forEach((address) => address.destroy({
            wait: true,
            error: () => { failed.push(address.get("name")); }
        }));
        if (failed.length) {
            showError(`${failed.length}件を削除できませんでした: ${failed.join("、")}`);
        }
    }
}
$(() => {
    new AppView();
});
