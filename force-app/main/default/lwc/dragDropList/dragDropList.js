import { LightningElement,track,api} from "lwc";

export default class dragDropList extends LightningElement {
 @track options = [];
    @track selectedOption;
	@api listValues;
    @track dragStart;

    get priorities() {
    return [
        { label: 'Task Name', value: 'tn' },
        { label: 'Branch', value: 'br' },
        { label: 'Age', value: 'ag' },
        { label: 'Vendor', value: 'vd' },
    ];
  }

    connectedCallback() {
        const items = [];
        this.listValues = this.priorities;
				if(this.listValues){
				this.listValues.forEach(function(value,i){
						items.push({
								sort : i,
								selected : false,
								value : value.label,
								id : value.value
						});
				});
				}
       /* for (let i = 1; i <= 10; i++) {
            items.push({
            sort : i,
            selected : false,
            value  : 'test'+i,
            id : this.uniqueId()
            });
        }*/
        this.options.push(...items);
        console.log('options: '+JSON.stringify(this.options));
        
    }

    DragStart(event) {
        this.dragStart = event.target.title;
        console.log('dragIndex' + event.target.title);
        event.target.classList.add("drag");
    }

  DragOver(event) {
    event.preventDefault();
    return false;
  }

  Drop(event) {
    event.stopPropagation();
    const DragValName = this.dragStart;
    const DropValName = event.currentTarget.title;
    console.log('dropIndex '+event.currentTarget.title);
    if (DragValName === DropValName) {
      return false;
    }
    const index = DropValName;
    const currentIndex = DragValName;
    const newIndex = DropValName;
    Array.prototype.move = function (from, to) {
      this.splice(to, 0, this.splice(from, 1)[0]);
    };
    this.options.move(currentIndex, newIndex);
    //let opts = this.options;
    console.log('options: '+JSON.stringify(this.options));
   // this.options = this.sortItems(this.options);
    
    //console.log('selected:'+this.selectedOption);
    // this.reorderItem('up');
    for(var i=0;i<this.options.length;i++){
        this.options[i].sort=i;
    }
    console.log('options 2: '+JSON.stringify(this.options));
  }

    uniqueId() {
        function chr4(){
            return Math.random().toString(16).slice(-4);
        }
        return chr4() + chr4() +
            '-' + chr4() +
            '-' + chr4() +
            '-' + chr4() +
            '-' + chr4() + chr4() + chr4();
    }

    handleListClick(event) {
        const id = event.currentTarget.dataset.value;
        let selectedOption = this.options.find(element => element.id === event.currentTarget.dataset.value);
        this.options.forEach( function(option){
            option.selected = false;
            
        });
        
        if(selectedOption) {
            selectedOption.selected = true;
            this.selectedOption = selectedOption;
        }

    }

    handleReorderItemUp(){
        this.reorderItem('up');
    }

    reorderItem(direction){
        let swapItem,swapIndex;
        let selectedOption = this.selectedOption;
        if(!selectedOption){
            return ;
        }
        let options = this.renumberItems(this.options);
        if (direction == 'up'){
            if (selectedOption.sort < 1 ){
                return;
            }
            swapIndex = selectedOption.sort - 1;
        }

        if (direction == 'down'){
            if (selectedOption.sort == options.length ){
                return;
            }
            swapIndex = selectedOption.sort + 1;
        }
        swapItem = this.getItemBySort(swapIndex,options);
        if (!swapItem){
            return;
        }

            let temp = selectedOption.sort;
            selectedOption.sort = swapItem.sort;
            swapItem.sort = temp;
            //sort and save
            this.options = this.sortItems(options);
            console.log('reordered items'+JSON.stringify(this.options));
            //create Event
            let swapEvent = new CustomEvent('change',{
            detail: [...this.options]
            });
            console.log('reordered: '+JSON.stringify(this.options));

            //dispatch the event
            this.dispatchEvent(swapEvent);

    }

    getItemBySort(sort,options){
        let optionToReturn;
        options.forEach( function(option){
            if (option.sort === sort){
                optionToReturn = option;
            }
        });
        return optionToReturn;

    }

    renumberItems(options){
        options = this.sortItems(options);
        options.forEach(function(option, index) {
            option.sort = index;
        });
        return options;

    }

    sortItems(options){
        options.sort(function(a, b) {
            return a.sort > b.sort ? 1 : -1;
        });
        return options;
    }

    handleReorderItemDown(){
				this.reorderItem('down');
    }
}