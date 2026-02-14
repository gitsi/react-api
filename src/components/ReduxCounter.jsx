import React from 'react';
import { connect } from 'react-redux';
import { increment, decrement, reset } from '../store/actions';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const ReduxCounter = ({ count, increment, decrement, reset }) => {
    return (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold text-slate-800">Classic Redux Counter</h3>
                <p className="text-slate-500">Global state managed via connect(), mapStateToProps, and mapDispatchToProps</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-6xl font-black text-indigo-600 tabular-nums">
                    {count}
                </span>
                <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest mt-2">
                    Current Value
                </span>
            </div>

            <div className="flex justify-center gap-4">
                <button
                    onClick={decrement}
                    className="p-4 bg-white border-2 border-slate-200 rounded-2xl text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all hover:scale-105 active:scale-95"
                    title="Decrement"
                >
                    <Minus size={24} />
                </button>

                <button
                    onClick={reset}
                    className="p-4 bg-white border-2 border-slate-200 rounded-2xl text-slate-600 hover:border-amber-500 hover:text-amber-600 transition-all hover:scale-105 active:scale-95"
                    title="Reset"
                >
                    <RotateCcw size={24} />
                </button>

                <button
                    onClick={increment}
                    className="p-4 bg-indigo-600 rounded-2xl text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 px-6"
                >
                    <Plus size={24} />
                    <span className="font-bold">Increment</span>
                </button>
            </div>

            <div className="pt-4 border-t border-slate-100 italic text-xs text-center text-slate-400">
                This component uses the classic Higher-Order Component (HOC) pattern instead of Hooks for demonstration.
            </div>
        </div>
    );
};

// 1. mapStateToProps: connects redux state to component props
const mapStateToProps = (state) => ({
    count: state.count
});

// 2. mapDispatchToProps: connects redux actions to component props
const mapDispatchToProps = (dispatch) => ({
    increment: () => dispatch(increment()),
    decrement: () => dispatch(decrement()),
    reset: () => dispatch(reset())
});

// 3. connect(): HOC that links the component to the store
export default connect(mapStateToProps, mapDispatchToProps)(ReduxCounter);
